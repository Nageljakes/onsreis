import { useEffect, useRef, useState } from 'react';
import { Check, Footprints, History, Info, Play, Trash2, Undo2, X } from 'lucide-react';
import { ClayIcon } from '../../components/art/ClayArt';
import { Button, Card, CardTitle, EmptyState, IconButton, cx } from '../../components/ui';
import { put, remove, uid } from '../../db/db';
import { useCollection } from '../../db/hooks';
import { fmtClock, fmtDateTime } from '../../lib/format';
import { useSettings } from '../../state/SettingsContext';
import { Banner, EmergencyLinks, TS, useNow } from './shared';

const KEY = 'sunbloom-kick-session';
const GOAL = 10;
const SLOW_AFTER_SEC = 2 * 60 * 60;

interface ActiveSession {
  /** epoch ms */
  startedAt: number;
  /** epoch ms of each counted movement (so "undo" and time-to-10 are exact). */
  taps: number[];
}

function readSession(): ActiveSession | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<ActiveSession> & { count?: number };
    if (typeof v.startedAt !== 'number') return null;
    const taps = Array.isArray(v.taps) ? v.taps.filter((n): n is number => typeof n === 'number') : [];
    return { startedAt: v.startedAt, taps };
  } catch {
    return null;
  }
}

function writeSession(s: ActiveSession | null) {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify({ ...s, count: s.taps.length }));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable — session still works until the app closes */
  }
}

export function KickCounter() {
  const { t, L, locale } = useSettings();
  const { items } = useCollection('kicks', (a, b) => b.startedAt.localeCompare(a.startedAt));
  const [session, setSessionState] = useState<ActiveSession | null>(readSession);
  const [ripples, setRipples] = useState<number[]>([]);
  const [savedFlash, setSavedFlash] = useState(false);
  const tapId = useRef(0);
  const now = useNow(session !== null);

  const setSession = (s: ActiveSession | null) => {
    writeSession(s);
    setSessionState(s);
  };

  // Keep in sync if another tab/window of the PWA changes the session.
  useEffect(() => {
    const on = (e: StorageEvent) => {
      if (e.key === KEY) setSessionState(readSession());
    };
    window.addEventListener('storage', on);
    return () => window.removeEventListener('storage', on);
  }, []);

  useEffect(() => {
    if (!savedFlash) return;
    const id = window.setTimeout(() => setSavedFlash(false), 2500);
    return () => window.clearTimeout(id);
  }, [savedFlash]);

  const count = session?.taps.length ?? 0;
  const elapsedSec = session ? Math.max(0, (now - session.startedAt) / 1000) : 0;
  const reachedMin = session && count >= GOAL ? Math.max(1, Math.round((session.taps[GOAL - 1] - session.startedAt) / 60_000)) : null;
  const slow = session !== null && count < GOAL && elapsedSec >= SLOW_AFTER_SEC;

  const start = () => setSession({ startedAt: Date.now(), taps: [] });

  const tap = () => {
    navigator.vibrate?.(15);
    const id = ++tapId.current;
    setRipples((r) => [...r, id]);
    window.setTimeout(() => setRipples((r) => r.filter((x) => x !== id)), 750);
    const base = session ?? { startedAt: Date.now(), taps: [] };
    setSession({ ...base, taps: [...base.taps, Date.now()] });
  };

  const undo = () => {
    if (!session || !session.taps.length) return;
    setSession({ ...session, taps: session.taps.slice(0, -1) });
  };

  const finish = async () => {
    if (!session) return;
    const end = Date.now();
    await put('kicks', {
      id: uid(),
      startedAt: new Date(session.startedAt).toISOString(),
      endedAt: new Date(end).toISOString(),
      kicks: session.taps.length,
      durationSec: Math.round((end - session.startedAt) / 1000),
    });
    setSession(null);
    setSavedFlash(true);
  };

  const discard = () => {
    if (session && session.taps.length > 0 && !confirm(L(TS.discardConfirm))) return;
    setSession(null);
  };

  const label = session ? `${t.kicks.tapToCount} (${count})` : `${t.kicks.start}: ${t.kicks.tapToCount}`;

  return (
    <div className="space-y-4">
      <Card tone="blush" className="flex flex-col items-center gap-5 py-7 text-center">
        <p className="eyebrow rounded-full border border-line bg-card px-3.5 py-1 shadow-[var(--shadow-pill)]">{t.kicks.goal}</p>

        <div className="relative grid place-items-center" style={{ width: 'min(68vw, 248px)' }}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-full border border-gold-bright/20 bg-gold-soft/45"
          />
          {ripples.map((id) => (
            <span
              key={id}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-4 border-gold-bright motion-safe:animate-ripple motion-reduce:hidden"
            />
          ))}
          <button
            type="button"
            onClick={tap}
            aria-label={label}
            className={cx(
              'relative grid aspect-square w-full place-items-center rounded-full border-4 border-white/80 bg-gradient-to-b from-white via-[#fff3f7] to-[#ffe4ec] p-6 shadow-lift transition-transform duration-100 select-none active:scale-[0.94] dark:border-white/15 dark:from-[#32242c] dark:to-[#241a20]',
              reachedMin !== null && 'ring-4 ring-emerald/55',
            )}
            style={{ WebkitTouchCallout: 'none' }}
          >
            <ClayIcon name="footprint" className="w-[70%] opacity-95" />
            <span
              className="metric-num absolute right-4 bottom-4 grid min-w-14 place-items-center rounded-full border border-line bg-card px-3 py-1.5 text-3xl shadow-soft"
              aria-hidden="true"
            >
              {session ? count : <Play className="size-6 translate-x-0.5 fill-current text-gold-bright" />}
            </span>
          </button>
        </div>

        <div className="grid w-full max-w-xs grid-cols-2 gap-3">
          <div className="rounded-[22px] border border-line bg-card px-3 py-3 shadow-[var(--shadow-pill)]">
            <p className="text-xs font-bold text-muted">{t.kicks.count}</p>
            <p className="mt-0.5 tabular font-display text-2xl font-extrabold" aria-live="polite" aria-atomic="true">
              <span className="text-gold-bright">{count}</span>
              <span className="text-base text-muted"> / {GOAL}</span>
            </p>
          </div>
          <div className="rounded-[22px] border border-line bg-card px-3 py-3 shadow-[var(--shadow-pill)]">
            <p className="text-xs font-bold text-muted">{t.kicks.elapsed}</p>
            <p className="mt-0.5 tabular font-display text-2xl font-extrabold">{fmtClock(elapsedSec)}</p>
          </div>
        </div>

        {!session && (
          <>
            <p className="max-w-xs text-muted">{t.kicks.tapToCount}</p>
            <Button onClick={start} className="min-w-48">
              <Play aria-hidden="true" />
              {t.kicks.start}
            </Button>
            {savedFlash && (
              <p role="status" className="inline-flex items-center gap-1.5 font-bold text-sage">
                <Check className="size-5" aria-hidden="true" />
                {L(TS.sessionSaved)}
              </p>
            )}
          </>
        )}

        {reachedMin !== null && (
          <Banner tone="sage" role="status" icon={<Check aria-hidden="true" />} className="w-full text-left">
            <p className="font-semibold">{t.kicks.reached(reachedMin)}</p>
            <p className="mt-1 text-sm text-muted">{L(TS.savePrompt)}</p>
            <Button variant="sage" className="mt-3" onClick={finish}>
              <Check aria-hidden="true" />
              {t.kicks.finish}
            </Button>
          </Banner>
        )}

        {slow && (
          <Banner tone="danger" role="alert" className="w-full text-left">
            <p className="font-semibold">{t.kicks.slow}</p>
            <EmergencyLinks />
          </Banner>
        )}

        {session && (
          <div className="flex w-full flex-wrap justify-center gap-2">
            <Button variant="secondary" onClick={undo} disabled={count === 0}>
              <Undo2 aria-hidden="true" />
              {t.kicks.undo}
            </Button>
            {reachedMin === null && (
              <Button onClick={finish} disabled={count === 0}>
                <Check aria-hidden="true" />
                {t.kicks.finish}
              </Button>
            )}
            <Button variant="ghost" onClick={discard}>
              <X aria-hidden="true" />
              {t.kicks.discard}
            </Button>
          </div>
        )}
      </Card>

      <Banner tone="info" icon={<Info aria-hidden="true" />}>
        <p>{t.kicks.guidance}</p>
      </Banner>

      <Card>
        <CardTitle icon={<History />}>{t.kicks.history}</CardTitle>
        {items.length === 0 ? (
          <EmptyState>{L(TS.noKicks)}</EmptyState>
        ) : (
          <ul className="-mx-1 divide-y divide-line">
            {items.map((k) => (
              <li key={k.id} className="flex items-center gap-3 px-1 py-2">
                <span
                  className={cx(
                    'grid size-11 shrink-0 place-items-center rounded-2xl [&>svg]:size-5',
                    k.kicks >= GOAL ? 'bg-sage-soft text-sage' : 'bg-gold-soft text-gold',
                  )}
                >
                  <Footprints aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{fmtDateTime(k.startedAt, locale)}</p>
                  <p className="tabular text-sm text-muted">
                    {k.kicks} {L(TS.kicksN)} · {fmtClock(k.durationSec)}
                  </p>
                </div>
                <IconButton
                  label={`${L(TS.deleteSession)} ${fmtDateTime(k.startedAt, locale)}`}
                  onClick={() => confirm(t.common.confirmDelete) && remove('kicks', k.id)}
                  className="text-muted hover:text-danger"
                >
                  <Trash2 />
                </IconButton>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
