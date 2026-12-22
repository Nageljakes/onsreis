import { useCallback, useEffect, useMemo } from 'react';
import { getOne, put } from '../../../db/db';
import { useCollection } from '../../../db/hooks';
import { toISODate, todayISO } from '../../../lib/pregnancy';
import type { DailyLog, GardenDay, GardenTaskId, GardenTreatKind } from '../../../types';
import { BABY_FACTS, LOVE_NOTES, PERSONAL_NOTES, TASK_POOL, VISITORS } from './gardenData';

export const TASKS_PER_DAY = 3;

const emptyDaily = (date: string): DailyLog => ({
  date,
  water: 0,
  supplements: { folic: false, iron: false, calcium: false, vitd: false },
});

/** FNV-1a string hash → unsigned 32-bit int. */
function hash(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Small deterministic PRNG so a given day always gets the same tasks. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Whole days since the Unix epoch for a yyyy-mm-dd string (timezone-safe). */
function dayNumber(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

export function tasksForDate(iso: string): GardenTaskId[] {
  const rnd = mulberry32(hash(`sunbloom-garden-${iso}`));
  const pool = [...TASK_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, TASKS_PER_DAY);
}

export function pickTreat(iso: string, collected: Set<string>, treatsSoFar: number): { kind: GardenTreatKind; id: string } {
  const n = dayNumber(iso);
  const cycle = Math.floor(n / 3);
  // The very first treat is always a garden visitor, as a warm welcome.
  let kind: GardenTreatKind = treatsSoFar === 0 ? 'visitor' : (['note', 'fact', 'visitor'] as const)[n % 3];

  if (kind === 'visitor') {
    const next = VISITORS.find((v) => !collected.has(v.id));
    if (next) return { kind, id: next.id };
    kind = 'note'; // Everyone has visited — fall back to a love note.
  }
  if (kind === 'fact') {
    return { kind, id: BABY_FACTS[cycle % BABY_FACTS.length].id };
  }
  // Personal notes from the partner come up on two of every three note days.
  if (PERSONAL_NOTES.length && cycle % 3 !== 2) {
    return { kind: 'note', id: PERSONAL_NOTES[cycle % PERSONAL_NOTES.length].id };
  }
  return { kind: 'note', id: LOVE_NOTES[cycle % LOVE_NOTES.length].id };
}

/** Read-modify-write today's garden state; skips the write when nothing changes. */
export async function updateGardenDay(fn: (g: GardenDay) => GardenDay, date = todayISO()): Promise<void> {
  const cur = (await getOne('daily', date)) ?? emptyDaily(date);
  const prev = cur.garden ?? {};
  const next = fn(prev);
  if (next === prev) return;
  await put('daily', { ...cur, garden: next });
}

/** Tick a garden task (safe to call from anywhere, any number of times). */
export function markGardenTask(id: GardenTaskId): void {
  void updateGardenDay((g) => (g.done?.includes(id) ? g : { ...g, done: [...(g.done ?? []), id] })).catch(() => {});
}

export function useGarden() {
  const date = todayISO();
  const { items: days, loading } = useCollection('daily');
  const { items: vitals } = useCollection('vitals');

  const today = days.find((d) => d.date === date);
  const garden: GardenDay = today?.garden ?? {};
  const tasks = useMemo(() => tasksForDate(date), [date]);

  const feltToday = vitals.some((v) => toISODate(new Date(v.at)) === date && (v.mood != null || v.symptoms?.length > 0));

  const isDone = useCallback(
    (id: GardenTaskId) =>
      (garden.done ?? []).includes(id) ||
      (id === 'water' && (today?.water ?? 0) >= 1) ||
      (id === 'feed' && Object.values(today?.supplements ?? {}).some(Boolean)) ||
      (id === 'feel' && feltToday),
    [garden.done, today?.water, today?.supplements, feltToday],
  );

  const doneCount = tasks.filter(isDone).length;

  const sorted = useMemo(() => [...days].sort((a, b) => a.date.localeCompare(b.date)), [days]);
  const collected = useMemo(
    () => sorted.flatMap((d) => (d.garden?.treat?.kind === 'visitor' ? [d.garden.treat.id] : [])),
    [sorted],
  );
  const visits = sorted.filter((d) => d.garden?.visited || d.date === date).length;
  const treatsSoFar = sorted.filter((d) => d.garden?.treat).length;

  // Record today's visit once the store has loaded (no streaks, just a gentle count).
  useEffect(() => {
    if (loading || garden.visited) return;
    void updateGardenDay((g) => (g.visited ? g : { ...g, visited: true }), date);
  }, [loading, garden.visited, date]);

  const openTreat = useCallback(async () => {
    if (garden.treat) return;
    const treat = pickTreat(date, new Set(collected), treatsSoFar);
    await updateGardenDay((g) => (g.treat ? g : { ...g, treat }), date);
  }, [garden.treat, date, collected, treatsSoFar]);

  return { loading, date, tasks, isDone, doneCount, garden, collected, visits, openTreat };
}
