import { useState, type CSSProperties } from 'react';
import { Coffee, Undo2 } from 'lucide-react';
import { put } from '../../../db/db';
import { useRecord } from '../../../db/hooks';
import { todayISO } from '../../../lib/pregnancy';
import { useSettings } from '../../../state/SettingsContext';
import type { DailyLog } from '../../../types';
import { CAFFEINE_DRINKS, CAFFEINE_LIMIT_MG } from '../../../data/canIData';
import { cx } from '../../../components/ui';
import { C } from './strings';

const emptyLog = (date: string): DailyLog => ({
  date,
  water: 0,
  supplements: { folic: false, iron: false, calcium: false, vitd: false },
});

/** Tap-to-log daily caffeine tracker, stored on today's DailyLog so it's included in backups. */
export function CaffeineCounter({ open, onToggle }: { open: boolean; onToggle: (open: boolean) => void }) {
  const { L } = useSettings();
  const date = todayISO();
  const { value } = useRecord('daily', date);
  const log = value ?? emptyLog(date);
  const entries = log.caffeine ?? [];
  const total = entries.reduce((s, e) => s + e.mg, 0);
  const pct = Math.min(100, Math.round((total / CAFFEINE_LIMIT_MG) * 100));
  const [announce, setAnnounce] = useState('');

  const save = (caffeine: NonNullable<DailyLog['caffeine']>) => put('daily', { ...log, date, caffeine });

  const add = (id: string) => {
    const d = CAFFEINE_DRINKS.find((x) => x.id === id);
    if (!d) return;
    save([...entries, { id, mg: d.mg, at: Date.now() }]);
    setAnnounce(`${L(C.cafAdded)}: ${L(d.name)} (${d.mg} mg). ${total + d.mg} / ${CAFFEINE_LIMIT_MG} mg`);
  };
  const undo = () => {
    save(entries.slice(0, -1));
    setAnnounce('');
  };

  const tone = total >= CAFFEINE_LIMIT_MG ? 'full' : total >= 100 ? 'mid' : 'low';
  const message = tone === 'full' ? L(C.cafFull) : tone === 'mid' ? L(C.cafMid) : L(C.cafLow);

  return (
    <details
      open={open}
      onToggle={(e) => onToggle((e.currentTarget as HTMLDetailsElement).open)}
      className="card linen group overflow-hidden"
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold">
          <Coffee className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg leading-tight font-extrabold tracking-[-0.015em]">{L(C.cafTitle)}</span>
          <span className="tabular block text-sm font-semibold text-muted">
            {total} / {CAFFEINE_LIMIT_MG} mg
          </span>
        </span>
        <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-card-2 text-muted transition group-open:rotate-180">
          ▾
        </span>
      </summary>

      <div className="space-y-4 px-4 pb-4">
        <div className="flex items-center gap-4">
          <div className="caf-ring-wrap shrink-0">
            <progress
              className={cx('caf-ring', tone === 'full' && 'is-full')}
              value={Math.min(total, CAFFEINE_LIMIT_MG)}
              max={CAFFEINE_LIMIT_MG}
              aria-label={L(C.cafRing)}
              aria-valuetext={`${total} / ${CAFFEINE_LIMIT_MG} mg`}
              style={{ '--p': pct } as CSSProperties}
            />
            <span className="caf-ring-content" aria-hidden="true">
              <span className="tabular block font-display text-2xl leading-none font-extrabold text-gold-bright">{total}</span>
              <span className="block text-xs font-bold text-muted">mg</span>
            </span>
          </div>
          <p className={cx('min-w-0 flex-1 text-[0.95rem] leading-snug font-bold', tone === 'full' && 'text-danger')}>{message}</p>
        </div>

        <div>
          <p className="mb-2 text-sm font-bold text-muted">{L(C.cafAdd)}</p>
          <ul className="grid grid-cols-2 gap-2.5">
            {CAFFEINE_DRINKS.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => add(d.id)}
                  className="flex min-h-16 w-full items-center gap-2.5 rounded-[22px] border border-line bg-card px-3 py-2 text-left shadow-[var(--shadow-pill)] transition hover:bg-gold-soft/50 active:scale-[0.97]"
                >
                  <span className="text-xl" aria-hidden="true">
                    {d.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm leading-tight font-bold">{L(d.name)}</span>
                    <span className="tabular block text-xs font-semibold text-gold">
                      {d.approx ? `≈ ${d.mg}` : `+${d.mg}`} mg
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {entries.length === 0 ? (
            <p className="text-sm text-muted">{L(C.cafNone)}</p>
          ) : (
            <>
              <ul className="flex min-w-0 flex-1 flex-wrap gap-1.5" aria-label={L(C.cafTitle)}>
                {entries.map((e, idx) => {
                  const d = CAFFEINE_DRINKS.find((x) => x.id === e.id);
                  return (
                    <li key={`${e.at}-${idx}`} className="rounded-full border border-line bg-card px-2.5 py-0.5 text-sm shadow-[var(--shadow-pill)]" title={d ? L(d.name) : undefined}>
                      <span aria-hidden="true">{d?.emoji ?? '☕'}</span>
                      <span className="sr-only">{d ? L(d.name) : ''}</span> <span className="tabular text-xs font-bold text-muted">{e.mg}</span>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={undo}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-card px-4 text-sm font-bold shadow-[var(--shadow-pill)] transition hover:bg-gold-soft active:scale-[0.97]"
              >
                <Undo2 className="size-4" aria-hidden="true" />
                {L(C.cafUndo)}
              </button>
            </>
          )}
        </div>
        <p className="text-xs text-muted">{L(C.cafNote)}</p>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </details>
  );
}
