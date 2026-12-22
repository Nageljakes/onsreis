import { useState } from 'react';
import { BarChart3, History, Info, Trash2 } from 'lucide-react';
import { SunflowerMark } from '../../components/art/GrowingSunflower';
import { WaveformBars } from '../../components/art/ClayArt';
import { Button, Card, CardTitle, EmptyState, IconButton, cx } from '../../components/ui';
import { CalmBreathModal } from '../../components/ui/CalmBreathModal';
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
  const [calmOpen, setCalmOpen] = useState(false);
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
          <p className="font-display text-lg leading-snug font-extrabold">{t.contractions.pattern511}</p>
          <EmergencyLinks tone="gold" />
        </Banner>
      )}

      <Card tone="blush" className="flex flex-col items-center gap-5 py-7 text-center">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={active !== null}
          className={cx(
            'relative grid aspect-square place-items-center rounded-full border-4 transition active:scale-[0.96]',
            active
              ? 'border-gold-bright bg-card shadow-lift'
              : 'border-white/90 bg-gradient-to-b from-white via-[#fff3f7] to-[#ffe4ec] shadow-lift hover:border-gold-bright/60 dark:border-white/15 dark:from-[#32242c] dark:to-[#241a20]',
          )}
          style={{ width: 'min(64vw, 236px)' }}
        >
          <span className="flex flex-col items-center gap-2">
            <SunflowerMark className={cx('w-[54%] drop-shadow-[0_6px_14px_rgb(255_77_121/0.25)]', active ? 'motion-safe:animate-breathe' : 'opacity-95')} />
            <span className="max-w-[82%] text-base leading-tight font-extrabold text-ink">{active ? t.contractions.stop : t.contractions.start}</span>
          </span>
        </button>

        {active ? (
          <div>
            <p className="eyebrow">{L(TS.inProgress)}</p>
            <p className="metric-num mt-1 text-5xl">
              {fmtClock(liveSec)}
            </p>
            <p className="mt-1.5 text-lg font-bold text-sage motion-safe:animate-breathe" aria-live="polite">
              {t.contractions.breathe}
            </p>
          </div>
        ) : (
          items.length === 0 && <p className="max-w-xs text-muted">{t.contractions.empty}</p>
        )}

        <Button variant={active ? 'primary' : 'secondary'} onClick={() => setCalmOpen(true)}>
          <WaveformBars active={active !== null} className={active ? 'text-white' : 'text-gold-bright'} />
          {t.today.calmBreath}
        </Button>
      </Card>

      <CalmBreathModal open={calmOpen} onClose={() => setCalmOpen(false)} />

      <Card>
        <CardTitle icon={<BarChart3 />}>{L(TS.lastHour)}</CardTitle>
        <dl className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-[22px] border border-line bg-card-2 px-1 py-3">
            <dt className="text-xs font-bold text-muted">{L(TS.contractions)}</dt>
            <dd className="metric-num mt-1 text-2xl">{lastHour.length}</dd>
          </div>
          <div className="rounded-[22px] border border-line bg-card-2 px-1 py-3">
            <dt className="text-xs font-bold text-muted">{t.contractions.avgDuration}</dt>
            <dd className="mt-1 tabular font-display text-2xl font-extrabold">{avgDur === null ? '—' : fmtClock(avgDur)}</dd>
          </div>
          <div className="rounded-[22px] border border-line bg-card-2 px-1 py-3">
            <dt className="text-xs font-bold text-muted">{t.contractions.avgFrequency}</dt>
            <dd className="mt-1 tabular font-display text-2xl font-extrabold">{avgFreq === null ? '—' : fmtClock(avgFreq)}</dd>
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
