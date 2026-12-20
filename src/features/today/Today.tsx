import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, CalendarDays, ChevronRight, Droplets, Heart, Minus, Pill, Plus, RotateCcw, Sprout } from 'lucide-react';
import { useSettings } from '../../state/SettingsContext';
import { useRecord } from '../../db/hooks';
import { put } from '../../db/db';
import { Button, Card, CardTitle, Chip, IconButton, cx } from '../../components/ui';
import { PetalConfetti } from '../../components/ui/PetalConfetti';
import { InstallHint } from '../../components/ui/InstallHint';
import { BabySizeArt } from '../../components/art/BabySizeArt';
import { GrowingSunflower, stageForWeek } from '../../components/art/GrowingSunflower';
import { getStatus, MAX_WEEK, MIN_WEEK, todayISO, trimesterFor, type PregnancyStatus } from '../../lib/pregnancy';
import { fmtDate, fmtLength, fmtWeight } from '../../lib/format';
import { getWeek } from '../../data/weeksData';
import { ENCOURAGEMENTS, SUPPLEMENTS } from '../../data/content';
import type { Tab } from '../../lib/router';
import type { DailyLog, SupplementId } from '../../types';

type Nav = (tab: Tab, sub?: string) => void;

export function Today({ navigate }: { navigate: Nav }) {
  const { settings, t, locale } = useSettings();
  const status = getStatus(settings);
  const hour = new Date().getHours();
  const greet = hour < 12 ? t.greeting.morning : hour < 18 ? t.greeting.afternoon : t.greeting.evening;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <p className="eyebrow">{fmtDate(new Date(), locale, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1 className="text-[1.85rem] leading-tight font-semibold">
          {greet}, <span className="text-gold">{settings.name || 'Claudia'}</span>
        </h1>
      </div>

      <InstallHint />

      {status ? (
        <>
          <StatusCard status={status} />
          <DualTracker currentWeek={status.dataWeek} navigate={navigate} />
        </>
      ) : (
        <>
          <Card>
            <CardTitle icon={<CalendarDays />}>{t.today.noDatesTitle}</CardTitle>
            <p className="text-muted">{t.today.noDatesBody}</p>
            <Button className="mt-4" onClick={() => navigate('settings')}>
              {t.today.setDates}
            </Button>
          </Card>
          <DualTracker currentWeek={null} navigate={navigate} />
        </>
      )}

      <DailyCare />
      <Encouragement />

      <button
        type="button"
        onClick={() => navigate('learn', 'redflags')}
        className="card flex min-h-14 items-center gap-3 border-danger/30 bg-danger-soft p-4 text-left text-danger transition active:scale-[0.99]"
      >
        <AlertTriangle className="size-6 shrink-0" aria-hidden="true" />
        <span className="flex-1 font-bold">{t.today.redFlagsShortcut}</span>
        <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}

/* ---------------- Status ring ---------------- */

function StatusCard({ status }: { status: PregnancyStatus }) {
  const { t, locale } = useSettings();
  const pct = Math.round(status.progress * 100);
  const r = 52;
  const c = 2 * Math.PI * r;
  const overdue = status.daysRemaining === 0;

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-4">
        <div className="relative size-32 shrink-0">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={r} fill="none" stroke="var(--c-line)" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="url(#ringGold)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - status.progress)}
              style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(.2,.8,.2,1)' }}
            />
            <defs>
              <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F2B705" />
                <stop offset="1" stopColor="#E5A00D" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="tabular font-display text-3xl leading-none font-semibold">{pct}%</div>
              <div className="mt-1 text-xs text-muted">{t.today.complete}</div>
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="eyebrow">{t.today.thisWeek}</p>
          <p className="font-display text-2xl leading-tight font-semibold">{t.today.weeksDays(status.week, status.day)}</p>
          <p className="mt-1 text-sm text-muted">
            {t.common.trimesterN(status.trimester)}
          </p>
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-card-2 px-3 py-2">
              <dt className="text-xs text-muted">{t.today.daysToGo}</dt>
              <dd className="tabular text-lg font-bold">{status.daysRemaining}</dd>
            </div>
            <div className="rounded-xl bg-card-2 px-3 py-2">
              <dt className="text-xs text-muted">{t.today.dueOn}</dt>
              <dd className="font-bold">{fmtDate(status.edd, locale, { day: 'numeric', month: 'short' })}</dd>
            </div>
          </dl>
        </div>
      </div>
      {overdue && <p className="mt-4 rounded-xl bg-gold-soft p-3 text-sm font-semibold">{t.today.overdue}</p>}
    </Card>
  );
}

/* ---------------- Baby size + growing sunflower ---------------- */

function DualTracker({ currentWeek, navigate }: { currentWeek: number | null; navigate: Nav }) {
  const { t, L } = useSettings();
  const [week, setWeek] = useState(currentWeek ?? 12);
  const sliderId = useId();

  useEffect(() => {
    if (currentWeek != null) setWeek(currentWeek);
  }, [currentWeek]);

  const data = getWeek(week);
  const stage = stageForWeek(week);
  const previewing = currentWeek != null && week !== currentWeek;
  const fill = `${((week - MIN_WEEK) / (MAX_WEEK - MIN_WEEK)) * 100}%`;
  const stageName = t.stages[stage];
  const stageDesc = t.stages[`${stage}Desc` as const];

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <span className="eyebrow flex-1">{previewing || currentWeek == null ? t.today.previewing(week) : t.common.weekN(week)}</span>
        {previewing && (
          <Chip onClick={() => setWeek(currentWeek!)}>
            <RotateCcw aria-hidden="true" />
            {t.today.backToToday}
          </Chip>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <figure className="flex flex-col items-center rounded-2xl bg-card-2 p-3 text-center">
          <div key={data.art} className="grid h-32 w-full place-items-center animate-rise">
            <BabySizeArt art={data.art} className="max-h-full w-auto max-w-full" title={L(data.size)} />
          </div>
          <figcaption className="mt-2">
            <span className="block text-xs text-muted">{t.today.sizeOfShort}</span>
            <span className="block font-display text-lg leading-tight font-semibold">{L(data.size)}</span>
          </figcaption>
        </figure>
        <figure className="flex flex-col items-center rounded-2xl bg-sage-soft/60 p-3 text-center">
          <div className="grid h-32 w-full place-items-center">
            <GrowingSunflower week={week} className="max-h-full w-auto" title={stageName} />
          </div>
          <figcaption className="mt-2">
            <span className="block text-xs text-muted">{t.today.yourSunflower}</span>
            <span className="block font-display text-lg leading-tight font-semibold">{stageName}</span>
          </figcaption>
        </figure>
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-xl bg-card-2 px-2 py-2">
          <dt className="text-xs text-muted">{t.today.length}</dt>
          <dd className="tabular font-bold">{fmtLength(data.lengthCm)}</dd>
          <dd className="text-[0.6875rem] text-muted">{data.measure === 'crl' ? t.today.crl : t.today.ch}</dd>
        </div>
        <div className="rounded-xl bg-card-2 px-2 py-2">
          <dt className="text-xs text-muted">{t.today.weight}</dt>
          <dd className="tabular font-bold">{fmtWeight(data.weightG, t.today.under1g)}</dd>
        </div>
        <div className="rounded-xl bg-card-2 px-2 py-2">
          <dt className="text-xs text-muted">{t.today.trimester}</dt>
          <dd className="tabular font-bold">{trimesterFor(week)}</dd>
        </div>
      </dl>

      <p className="mt-3 flex gap-2 text-sm text-muted">
        <Sprout className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
        <span>{stageDesc}</span>
      </p>

      <div className="mt-4">
        <label htmlFor={sliderId} className="label flex justify-between">
          <span>{t.today.previewWeek}</span>
          <span className="tabular text-gold">{week}</span>
        </label>
        <input
          id={sliderId}
          type="range"
          min={MIN_WEEK}
          max={MAX_WEEK}
          step={1}
          value={week}
          onChange={(e) => setWeek(Number(e.target.value))}
          className="scrubber w-full"
          style={{ ['--fill' as string]: fill }}
          aria-valuetext={`${t.common.weekN(week)} — ${L(data.size)}`}
        />
        <div className="mt-1 flex justify-between text-[0.6875rem] text-muted tabular" aria-hidden="true">
          <span>4</span>
          <span>13</span>
          <span>27</span>
          <span>40</span>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-line p-3">
        <p className="eyebrow mb-1">{t.today.babyThisWeek}</p>
        <p className="text-sm">{L(data.baby)}</p>
        <button
          type="button"
          onClick={() => navigate('learn', `week-${week}`)}
          className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-gold"
        >
          <BookOpen className="size-4" aria-hidden="true" />
          {t.common.readMore}
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </Card>
  );
}

/* ---------------- Daily care ---------------- */

const emptyLog = (date: string): DailyLog => ({
  date,
  water: 0,
  supplements: { folic: false, iron: false, calcium: false, vitd: false },
});

function DailyCare() {
  const { t, L, settings } = useSettings();
  const date = todayISO();
  const { value } = useRecord('daily', date);
  const log = value ?? emptyLog(date);
  const goal = Math.max(1, settings.waterGoal || 8);
  const [fire, setFire] = useState(0);

  const complete = log.water >= goal && SUPPLEMENTS.every((s) => log.supplements[s.id]);
  const wasComplete = useRef<boolean | null>(null);

  useEffect(() => {
    if (value === undefined && wasComplete.current === null) return;
    if (wasComplete.current === false && complete) setFire(Date.now());
    wasComplete.current = complete;
  }, [complete, value]);

  const save = (patch: Partial<DailyLog>) => put('daily', { ...log, ...patch, date });
  const setWater = (n: number) => save({ water: Math.max(0, Math.min(goal + 6, n)) });
  const toggle = (id: SupplementId) => save({ supplements: { ...log.supplements, [id]: !log.supplements[id] } });

  return (
    <Card>
      <CardTitle icon={<Heart />}>{t.today.dailyCare}</CardTitle>

      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          <Droplets className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{t.today.hydration}</p>
          <p className="tabular text-sm text-muted" aria-live="polite">
            {t.today.glasses(log.water, goal)}
          </p>
        </div>
        <IconButton label={t.today.removeGlass} onClick={() => setWater(log.water - 1)} disabled={log.water === 0} className="bg-card-2 disabled:opacity-40">
          <Minus />
        </IconButton>
        <IconButton label={t.today.addGlass} onClick={() => setWater(log.water + 1)} className="bg-gold-bright text-on-gold">
          <Plus />
        </IconButton>
      </div>
      <div className="mt-3 flex gap-1" aria-hidden="true">
        {Array.from({ length: goal }, (_, i) => (
          <span
            key={i}
            className={cx('h-2 flex-1 rounded-full transition-colors duration-300', i < log.water ? 'bg-sky-400' : 'bg-line')}
          />
        ))}
      </div>

      <p className="mt-5 mb-2 flex items-center gap-2 font-bold">
        <Pill className="size-4 text-gold" aria-hidden="true" />
        {t.today.supplements}
      </p>
      <div className="grid grid-cols-2 gap-2">
        {SUPPLEMENTS.map((s) => {
          const on = log.supplements[s.id];
          return (
            <button
              key={s.id}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => toggle(s.id)}
              className={cx(
                'flex min-h-14 items-center gap-2 rounded-2xl border px-3 text-left transition active:scale-[0.98]',
                on ? 'border-gold bg-gold-soft' : 'border-line bg-card-2',
              )}
            >
              <span
                className={cx(
                  'grid size-6 shrink-0 place-items-center rounded-full border-2 transition',
                  on ? 'border-gold bg-gold-bright text-on-gold' : 'border-line',
                )}
                aria-hidden="true"
              >
                {on && (
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                  </svg>
                )}
              </span>
              <span className="min-w-0">
                <span className="block text-sm leading-tight font-bold">{L(s.label)}</span>
                <span className="block text-xs text-muted">{L(s.hint)}</span>
              </span>
            </button>
          );
        })}
      </div>

      {complete && <p className="mt-4 rounded-xl bg-gold-soft p-3 text-center text-sm font-bold animate-rise">{t.today.allDone}</p>}
      <PetalConfetti fire={fire} />
    </Card>
  );
}

/* ---------------- Encouragement ---------------- */

function Encouragement() {
  const { t, L } = useSettings();
  const note = useMemo(() => {
    const now = new Date();
    const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
    return ENCOURAGEMENTS[dayOfYear % ENCOURAGEMENTS.length];
  }, []);
  return (
    <Card className="relative overflow-hidden">
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute -right-4 -bottom-6 size-28 text-sage opacity-15" aria-hidden="true">
        <path d="M50 100 C50 70 48 50 52 20" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M51 60 C35 55 25 42 24 30 C38 33 48 44 51 60Z" fill="currentColor" />
        <path d="M51 45 C64 42 74 30 76 18 C62 20 53 31 51 45Z" fill="currentColor" />
      </svg>
      <p className="eyebrow">{t.today.encouragement}</p>
      <p className="mt-1 font-display text-xl leading-snug">“{L(note)}”</p>
    </Card>
  );
}
