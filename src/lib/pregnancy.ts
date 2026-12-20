import type { Settings, Trimester } from '../types';

const DAY_MS = 86_400_000;
export const PREGNANCY_DAYS = 280;
export const MIN_WEEK = 4;
export const MAX_WEEK = 40;

/** Parse yyyy-mm-dd as a *local* calendar date (never UTC). */
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** Format a Date as local yyyy-mm-dd. */
export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayISO(): string {
  return toISODate(new Date());
}

/** Whole calendar days from a to b, immune to DST / time-of-day. */
export function daysBetween(a: Date, b: Date): number {
  const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((ub - ua) / DAY_MS);
}

export function addDays(d: Date, n: number): Date {
  const r = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  r.setDate(r.getDate() + n);
  return r;
}

/** Estimated due date (Naegele: LMP + 280 days) or the stored EDD / sonar EDD. */
export function getEdd(s: Pick<Settings, 'datingMethod' | 'lmp' | 'edd'>): Date | null {
  if (s.datingMethod === 'lmp' && s.lmp) return addDays(parseISODate(s.lmp), PREGNANCY_DAYS);
  if (s.datingMethod === 'edd' && s.edd) return parseISODate(s.edd);
  return null;
}

export function trimesterFor(week: number): Trimester {
  if (week < 14) return 1;
  if (week < 28) return 2;
  return 3;
}

export interface PregnancyStatus {
  edd: Date;
  lmp: Date;
  /** Days since LMP (gestational age in days). */
  gaDays: number;
  week: number;
  day: number;
  trimester: Trimester;
  daysRemaining: number;
  /** 0..1 */
  progress: number;
  /** Week clamped into the 4–40 dataset range. */
  dataWeek: number;
}

export function getStatus(
  s: Pick<Settings, 'datingMethod' | 'lmp' | 'edd'>,
  on: Date = new Date(),
): PregnancyStatus | null {
  const edd = getEdd(s);
  if (!edd) return null;
  const lmp = addDays(edd, -PREGNANCY_DAYS);
  const gaDays = Math.max(0, daysBetween(lmp, on));
  const week = Math.floor(gaDays / 7);
  const day = gaDays % 7;
  return {
    edd,
    lmp,
    gaDays,
    week,
    day,
    trimester: trimesterFor(week),
    daysRemaining: Math.max(0, daysBetween(on, edd)),
    progress: Math.min(1, gaDays / PREGNANCY_DAYS),
    dataWeek: clampWeek(week),
  };
}

export function clampWeek(w: number): number {
  return Math.min(MAX_WEEK, Math.max(MIN_WEEK, w));
}

/** Week + day label data for a given timestamp (used to tag journal entries). */
export function weekDayAt(
  s: Pick<Settings, 'datingMethod' | 'lmp' | 'edd'>,
  at: Date,
): { week: number; day: number } | null {
  const st = getStatus(s, at);
  return st ? { week: st.week, day: st.day } : null;
}

/** Validate that a chosen date gives a plausible pregnancy (0–44 weeks today). */
export function isPlausible(s: Pick<Settings, 'datingMethod' | 'lmp' | 'edd'>): boolean {
  const st = getStatus(s);
  if (!st) return false;
  const ga = daysBetween(st.lmp, new Date());
  return ga >= 0 && ga <= 44 * 7;
}
