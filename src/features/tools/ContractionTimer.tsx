import { useState } from 'react';
import { BarChart3, History, Info, Trash2 } from 'lucide-react';
import { SunflowerMark } from '../../components/art/GrowingSunflower';
import { Button, Card, CardTitle, EmptyState, IconButton, cx } from '../../components/ui';
import { clearStore, put, remove, uid } from '../../db/db';
import { useCollection } from '../../db/hooks';
import { fmtClock, fmtTime } from '../../lib/format';
import { useSettings } from '../../state/SettingsContext';
import { detectFiveOneOne, withStats } from './fiveOneOne';
import { Banner, EmergencyLinks, TS, useNow } from './shared';

const KEY = 'sunbloom-contraction-active';

function readActive(): number | null {
  try {
    const v = Number(localStorage.getItem(KEY));
    return Number.isFinite(v) && v > 0 ? v : null;
  } catch {
    return null;
  }
}

function writeActive(v: number | null) {
  try {
    if (v === null) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, String(v));
  } catch {
    /* storage unavailable — timer still works for this session */
  }
}

const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

export function ContractionTimer() {
  const { t, L, locale } = useSettings();
  const { items } = useCollection('contractions');
  const [active, setActive] = useState<number | null>(readActive);
  const now = useNow(true, active ? 500 : 15_000);

  const stats = withStats(items);
  const newestFirst = [...stats].reverse();
  const pattern = detectFiveOneOne(items, now);

  const hourAgo = now - 60 * 60_000;
  const lastHour = stats.filter((s) => s.c.start >= hourAgo);
  const avgDur = avg(lastHour.map((s) => s.durationSec));
  const avgFreq = avg(lastHour.filter((s) => s.intervalSec !== null).map((s) => s.intervalSec!));

  const toggle = async () => {
    navigator.vibrate?.(20);
    if (active === null) {
      const start = Date.now();
      writeActive(start);
      setActive(start);
      return;
    }
    const end = Date.now();
    const start = active;
    writeActive(null);
    setActive(null);
    await put('contractions', { id: uid(), start, end });
  };

  const clearAll = async () => {
    if (!confirm(L(TS.clearConfirm))) return;
    writeActive(null);
    setActive(null);
    await clearStore('contractions');
  };

  const liveSec = active ? (now - active) / 1000 : 0;

  return (
    <div className="space-y-4">
      {pattern.reached && (
        <Banner tone="gold" role="alert" className="border-2 border-gold shadow-lift">
          <p className="font-display text-lg font-semibold leading-snug">{t.contractions.pattern511}</p>
          <EmergencyLinks tone="gold" />
        </Banner>
      )}

      <Card className="flex flex-col items-center gap-4 py-6 text-center">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={active !== null}
          className={cx(
            'relative grid aspect-square place-items-center rounded-full border-4 transition active:scale-[0.97]',
            active ? 'border-gold bg-gold-soft shadow-lift' : 'border-line bg-card-2 shadow-soft hover:border-gold',
          )}
          style={{ width: 'min(64vw, 240px)' }}
        >
          <span className="flex flex-col items-center gap-2">
            <SunflowerMark className={cx('w-[58%]', active ? 'motion-safe:animate-breathe' : 'opacity-90')} />
            <span className="max-w-[80%] text-base font-bold leading-tight">{active ? t.contractions.stop : t.contractions.start}</span>
          </span>
        </button>

        {active ? (
          <div>
            <p className="eyebrow">{L(TS.inProgress)}</p>
            <p className="tabular font-display text-5xl font-semibold">
              {fmtClock(liveSec)}
            </p>
            <p className="mt-1 text-lg text-sage motion-safe:animate-breathe" aria-live="polite">
              {t.contractions.breathe}
            </p>
          </div>
        ) : (
          items.length === 0 && <p className="max-w-xs text-muted">{t.contractions.empty}</p>
        )}
      </Card>

      <Card>
        <CardTitle icon={<BarChart3 />}>{L(TS.lastHour)}</CardTitle>
        <dl className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-card-2 px-1 py-3">
            <dt className="text-xs font-bold text-muted">{L(TS.contractions)}</dt>
            <dd className="tabular font-display text-2xl font-semibold">{lastHour.length}</dd>
          </div>
          <div className="rounded-2xl bg-card-2 px-1 py-3">
            <dt className="text-xs font-bold text-muted">{t.contractions.avgDuration}</dt>
            <dd className="tabular font-display text-2xl font-semibold">{avgDur === null ? '—' : fmtClock(avgDur)}</dd>
          </div>
          <div className="rounded-2xl bg-card-2 px-1 py-3">
            <dt className="text-xs font-bold text-muted">{t.contractions.avgFrequency}</dt>
            <dd className="tabular font-display text-2xl font-semibold">{avgFreq === null ? '—' : fmtClock(avgFreq)}</dd>
          </div>
        </dl>
        {lastHour.length > 0 && <p className="mt-3 text-sm text-muted">{t.contractions.progressing(lastHour.length)}</p>}
      </Card>

      <Card>
        <CardTitle
          icon={<History />}
          action={
            items.length > 0 ? (
              <Button variant="danger" className="min-h-10 px-3 text-sm" onClick={clearAll}>
                {t.contractions.clear}
              </Button>
            ) : undefined
          }
        >
          {t.contractions.history}
        </CardTitle>
        {newestFirst.length === 0 ? (
          <EmptyState>{t.contractions.empty}</EmptyState>
        ) : (
          <div role="region" aria-label={L(TS.historyTable)} tabIndex={0} className="-mx-1 overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[300px] border-collapse text-left tabular">
              <thead>
                <tr className="border-b border-line text-xs text-muted">
                  <th scope="col" className="px-2 py-2 font-bold">
                    {t.contractions.started}
                  </th>
                  <th scope="col" className="px-2 py-2 font-bold">
                    {t.contractions.duration}
                  </th>
                  <th scope="col" className="px-2 py-2 font-bold">
                    {t.contractions.frequency}
                  </th>
                  <th scope="col" className="w-12 px-0 py-2">
                    <span className="sr-only">{t.common.delete}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {newestFirst.map((s) => (
                  <tr key={s.c.id} className="border-b border-line last:border-0">
                    <td className="px-2 py-1 font-semibold">{fmtTime(s.c.start, locale)}</td>
                    <td className={cx('px-2 py-1', s.durationSec >= 55 && 'font-semibold text-sage')}>{fmtClock(s.durationSec)}</td>
                    <td className="px-2 py-1">{s.intervalSec === null ? '—' : fmtClock(s.intervalSec)}</td>
                    <td className="px-0 py-0.5">
                      <IconButton
                        label={`${L(TS.deleteRow)} ${fmtTime(s.c.start, locale)}`}
                        onClick={() => confirm(t.common.confirmDelete) && remove('contractions', s.c.id)}
                        className="text-muted hover:text-danger"
                      >
                        <Trash2 />
                      </IconButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Banner tone="info" icon={<Info aria-hidden="true" />}>
        <p>{t.contractions.rule511}</p>
      </Banner>
      <Banner tone="gold">
        <p>{t.contractions.waterBreak}</p>
        <EmergencyLinks tone="gold" />
      </Banner>
    </div>
  );
}
