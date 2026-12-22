import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertTriangle, BookOpen, CalendarDays, Check, ChevronRight, Minus, Plus, RotateCcw, Sparkles, Sprout } from 'lucide-react';
import { useSettings } from '../../state/SettingsContext';
import { useRecord } from '../../db/hooks';
import { put } from '../../db/db';
import { Button, Card, CardTitle, Chip, IconButton, Segmented, cx } from '../../components/ui';
import { PetalConfetti } from '../../components/ui/PetalConfetti';
import { InstallHint } from '../../components/ui/InstallHint';
import { CalmBreathModal } from '../../components/ui/CalmBreathModal';
import { BabySizeArt } from '../../components/art/BabySizeArt';
import { GrowingSunflower, stageForWeek } from '../../components/art/GrowingSunflower';
import { BloomieMascot, ClayIcon, WaveformBars } from '../../components/art/ClayArt';
import { getStatus, MAX_WEEK, MIN_WEEK, todayISO, trimesterFor, type PregnancyStatus } from '../../lib/pregnancy';
import { fmtDate, fmtLength, fmtWeight } from '../../lib/format';
import { getWeek } from '../../data/weeksData';
import { ENCOURAGEMENTS, SUPPLEMENTS } from '../../data/content';
import type { Tab } from '../../lib/router';
import type { DailyLog, SupplementId } from '../../types';
import { GardenTeaser } from '../tools/garden/GardenTeaser';

type Nav = (tab: Tab, sub?: string) => void;
type JourneyView = 'baby' | 'mother';

export function Today({ navigate }: { navigate: Nav }) {
  const { settings, t, locale } = useSettings();
  const status = getStatus(settings);
  const hour = new Date().getHours();
  const greet = hour < 12 ? t.greeting.morning : hour < 18 ? t.greeting.afternoon : t.greeting.evening;
  const [calmOpen, setCalmOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      {/* Greeting */}
      <div className="relative pt-1">
        <p className="eyebrow mb-1.5 inline-flex items-center rounded-full border border-line bg-card px-3 py-1 shadow-[var(--shadow-pill)]">
          {fmtDate(new Date(), locale, { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 className="text-[1.9rem] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink">
          {greet}, <span className="text-gold-bright">{settings.name || 'Claudia'}</span>
        </h1>
      </div>

      <InstallHint />

      {/* Asymmetric 2-Column Hero Bento Grid */}
      {status ? (
        <>
          <HeroBento status={status} onOpenCalm={() => setCalmOpen(true)} />
          <DualTracker currentWeek={status.dataWeek} navigate={navigate} />
        </>
      ) : (
        <>
          <div className="relative mt-5">
            <BloomieMascot
              variant="peek"
              className="pointer-events-none absolute -top-9 right-5 z-10 w-20 drop-shadow-[0_6px_12px_rgb(255_77_121/0.18)]"
            />
            <Card tone="blush" className="relative overflow-hidden">
              <CardTitle icon={<CalendarDays />}>{t.today.noDatesTitle}</CardTitle>
              <p className="text-[0.95rem] text-muted">{t.today.noDatesBody}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button onClick={() => navigate('settings')}>{t.today.setDates}</Button>
                <Button variant="secondary" onClick={() => setCalmOpen(true)}>
                  <WaveformBars className="text-gold-bright" />
                  {t.today.calmBreath}
                </Button>
              </div>
            </Card>
          </div>
          <DualTracker currentWeek={null} navigate={navigate} />
        </>
      )}

      <GardenTeaser navigate={navigate} />
      <DailyCare />
      <Encouragement />

      <button
        type="button"
        onClick={() => navigate('learn', 'redflags')}
        className="card flex min-h-14 items-center gap-3 border-danger/25 bg-danger-soft/90 p-4 text-left text-danger shadow-[var(--shadow-pill)] transition active:scale-[0.99]"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-card text-danger shadow-soft">
          <AlertTriangle className="size-5" aria-hidden="true" />
        </span>
        <span className="flex-1 font-bold">{t.today.redFlagsShortcut}</span>
        <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
      </button>

      <CalmBreathModal open={calmOpen} onClose={() => setCalmOpen(false)} />
    </div>
  );
}

/* ---------------- Asymmetric 2-Column Hero Bento ---------------- */

function HeroBento({ status, onOpenCalm }: { status: PregnancyStatus; onOpenCalm: () => void }) {
  const { t, L, locale } = useSettings();
  const pct = Math.round(status.progress * 100);
  const r = 38;
  const c = 2 * Math.PI * r;
  const overdue = status.daysRemaining === 0;
  const weekData = getWeek(status.dataWeek);

  return (
    <div className="relative mt-5">
      {/* Squishy 3D Bloomie peeking over the top-right corner */}
      <BloomieMascot
        variant="peek"
        className="pointer-events-none absolute -top-9 right-4 z-10 w-[76px] drop-shadow-[0_6px_14px_rgb(255_77_121/0.2)]"
      />

      <div className="grid grid-cols-1 items-stretch gap-3.5 min-[360px]:grid-cols-12">
        {/* Tall left showcase card */}
        <section className="card-blush relative flex min-w-0 flex-col justify-between p-4 sm:p-5 min-[360px]:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-full border border-line bg-card px-2.5 py-0.5 text-[0.7rem] font-extrabold tracking-wider text-gold uppercase shadow-[var(--shadow-pill)]">
                {t.today.thisWeek}
              </span>
              <span className="tabular inline-flex items-center rounded-full border border-line bg-card px-2 py-0.5 text-[0.7rem] font-bold text-muted">
                +{status.day}d
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="metric-num text-[3.1rem] sm:text-[3.5rem]">{status.week}</span>
              <span className="min-w-0 text-sm leading-tight font-bold text-ink">{t.today.weeksTogether}</span>
            </div>
          </div>

          <div className="my-2 flex flex-col items-center text-center">
            <div className="grid h-24 w-full place-items-center sm:h-28">
              <BabySizeArt art={weekData.art} className="max-h-full w-auto max-w-full" title={L(weekData.size)} />
            </div>
            <p className="mt-1 text-xs font-semibold text-muted">{t.today.sizeOfShort}</p>
            <p className="font-display text-base leading-tight font-extrabold text-ink">{L(weekData.size)}</p>
          </div>

          <Button onClick={onOpenCalm} block className="mt-1 min-h-11 gap-1.5 px-2.5 text-[0.8rem] whitespace-nowrap sm:text-sm">
            <WaveformBars className="shrink-0" />
            <span>{t.today.calmBreath}</span>
          </Button>
        </section>

        {/* Right stacked metric cards */}
        <div className="grid min-w-0 grid-cols-2 gap-3.5 min-[360px]:col-span-5 min-[360px]:grid-cols-1 min-[360px]:grid-rows-2">
          {/* Progress ring card */}
          <section className="card linen flex min-w-0 flex-col items-center justify-center p-3.5 text-center sm:p-4">
            <div className="relative size-22 sm:size-24">
              <svg viewBox="0 0 96 96" className="size-full -rotate-90" aria-hidden="true">
                <defs>
                  <linearGradient id="ringRoseHero" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FF88A8" />
                    <stop offset="100%" stopColor="#FF4D79" />
                  </linearGradient>
                </defs>
                <circle cx="48" cy="48" r={r} fill="none" stroke="var(--c-gold-soft)" strokeWidth="9" />
                <circle
                  cx="48"
                  cy="48"
                  r={r}
                  fill="none"
                  stroke="url(#ringRoseHero)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={c}
                  strokeDashoffset={c * (1 - status.progress)}
                  style={{ transition: 'stroke-dashoffset 850ms cubic-bezier(.2,.8,.2,1)' }}
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="leading-none">
                  <div className="tabular font-display text-xl font-extrabold text-ink sm:text-2xl">{pct}%</div>
                  <div className="mt-0.5 text-[0.65rem] font-bold text-muted">{t.today.complete}</div>
                </div>
              </div>
            </div>
            <span className="mt-2 inline-flex items-center rounded-full bg-gold-soft px-2.5 py-0.5 text-[0.7rem] font-bold text-gold">
              {t.common.trimesterN(status.trimester)}
            </span>
          </section>

          {/* Days to go & due date card */}
          <section className="card linen flex min-w-0 flex-col items-center justify-between p-3.5 text-center sm:p-4">
            <p className="text-[0.7rem] font-extrabold tracking-wider text-muted uppercase">{t.today.daysToGo}</p>
            <p className="metric-num my-1 text-[2.25rem] sm:text-[2.6rem]">{status.daysRemaining}</p>
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-line bg-card-2 px-2.5 py-1 text-[0.7rem] font-bold text-ink">
              <span className="truncate">
                {t.today.dueOn} {fmtDate(status.edd, locale, { day: 'numeric', month: 'short' })}
              </span>
            </span>
          </section>
        </div>
      </div>

      {overdue && (
        <p className="mt-3 rounded-2xl border border-gold/30 bg-gold-soft p-3 text-center text-sm font-bold text-gold">
          {t.today.overdue}
        </p>
      )}
    </div>
  );
}

/* ---------------- Weekly Journey Bento (Horizontal Week Strip + Baby | Mother) ---------------- */

const WEEKS = Array.from({ length: MAX_WEEK - MIN_WEEK + 1 }, (_, i) => MIN_WEEK + i);

function DualTracker({ currentWeek, navigate }: { currentWeek: number | null; navigate: Nav }) {
  const { t, L } = useSettings();
  const [week, setWeek] = useState(currentWeek ?? 12);
  const [view, setView] = useState<JourneyView>('baby');
  const sliderId = useId();
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentWeek != null) setWeek(currentWeek);
  }, [currentWeek]);

  // Gently keep the active week pill centred in the horizontal strip. Only the
  // strip scrolls (never the page), so dragging the slider can't yank the view.
  useEffect(() => {
    const strip = stripRef.current;
    const el = strip?.querySelector<HTMLButtonElement>(`[data-week="${week}"]`);
    if (!strip || !el) return;
    const left =
      strip.scrollLeft + (el.getBoundingClientRect().left - strip.getBoundingClientRect().left) - (strip.clientWidth - el.offsetWidth) / 2;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
  }, [week]);

  const data = getWeek(week);
  const stage = stageForWeek(week);
  const previewing = currentWeek != null && week !== currentWeek;
  const fill = `${((week - MIN_WEEK) / (MAX_WEEK - MIN_WEEK)) * 100}%`;
  const stageName = t.stages[stage];
  const stageDesc = t.stages[`${stage}Desc` as const];

  return (
    <Card>
      <div className="mb-3 flex min-h-10 items-center gap-2">
        <span className="eyebrow flex-1">{previewing || currentWeek == null ? t.today.previewing(week) : t.common.weekN(week)}</span>
        {previewing && (
          <Chip onClick={() => setWeek(currentWeek!)}>
            <RotateCcw aria-hidden="true" />
            {t.today.backToToday}
          </Chip>
        )}
      </div>

      {/* Horizontal week pill strip */}
      <div
        ref={stripRef}
        role="group"
        aria-label={t.today.previewWeek}
        className="-mx-2 mb-3 flex gap-1.5 overflow-x-auto overscroll-x-contain px-2 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {WEEKS.map((w) => {
          const active = w === week;
          return (
            <button
              key={w}
              type="button"
              data-week={w}
              aria-pressed={active}
              onClick={() => setWeek(w)}
              className={cx(
                'tabular grid h-9 min-w-11 shrink-0 place-items-center rounded-full px-3 text-xs font-extrabold transition active:scale-95',
                active ? 'btn-clay text-white' : 'border border-line bg-card-2 text-muted hover:text-ink',
              )}
            >
              W{w}
            </button>
          );
        })}
      </div>

      {/* Range scrubber — sits above the variable-height content so the
          thumb never moves under the finger while dragging. */}
      <div className="mb-4">
        <label htmlFor={sliderId} className="label flex justify-between">
          <span>{t.today.previewWeek}</span>
          <span className="tabular font-extrabold text-gold-bright">{week}</span>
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
        <div className="mt-0.5 flex justify-between text-[0.6875rem] font-semibold text-muted tabular" aria-hidden="true">
          <span>4</span>
          <span>13</span>
          <span>27</span>
          <span>40</span>
        </div>
      </div>
      {/* Mother | Baby Segmented Toggle */}
      <Segmented<JourneyView>
        label={t.today.thisWeek}
        value={view}
        onChange={setView}
        options={[
          { value: 'baby', label: t.today.tabBaby },
          { value: 'mother', label: t.today.tabMother },
        ]}
        className="mb-4"
      />

      {view === 'baby' ? (
        <div className="animate-rise space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <figure className="card-blush flex min-w-0 flex-col items-center p-3 text-center">
              <div key={data.art} className="grid h-28 w-full place-items-center animate-rise">
                <BabySizeArt art={data.art} className="max-h-full w-auto max-w-full" title={L(data.size)} />
              </div>
              <figcaption className="mt-1.5">
                <span className="block text-[0.7rem] font-semibold text-muted">{t.today.sizeOfShort}</span>
                <span className="block font-display text-base leading-tight font-extrabold text-ink">{L(data.size)}</span>
              </figcaption>
            </figure>
            <figure className="flex min-w-0 flex-col items-center rounded-[24px] border border-line bg-sage-soft/75 p-3 text-center shadow-[inset_0_1px_0_rgb(255_255_255/0.6)]">
              <div className="grid h-28 w-full place-items-center">
                <GrowingSunflower week={week} className="h-full w-full" title={stageName} />
              </div>
              <figcaption className="mt-1.5">
                <span className="block text-[0.7rem] font-semibold text-muted">{t.today.yourSunflower}</span>
                <span className="block font-display text-base leading-tight font-extrabold text-ink">{stageName}</span>
              </figcaption>
            </figure>
          </div>

          {/* Floating metric pills */}
          <dl className="flex flex-wrap justify-center gap-2 text-xs">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 shadow-[var(--shadow-pill)]">
              <span aria-hidden="true">📏</span>
              <dt className="text-muted">{t.today.length}</dt>
              <dd className="tabular font-extrabold text-gold">{fmtLength(data.lengthCm)}</dd>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 shadow-[var(--shadow-pill)]">
              <span aria-hidden="true">⚖️</span>
              <dt className="text-muted">{t.today.weight}</dt>
              <dd className="tabular font-extrabold text-gold">{fmtWeight(data.weightG, t.today.under1g)}</dd>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 shadow-[var(--shadow-pill)]">
              <span aria-hidden="true">🌱</span>
              <dt className="text-muted">{t.today.trimester}</dt>
              <dd className="tabular font-extrabold text-sage">{trimesterFor(week)}</dd>
            </div>
          </dl>

          <p className="flex gap-2 px-1 text-sm text-muted">
            <Sprout className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
            <span>{stageDesc}</span>
          </p>

          <div className="rounded-[24px] border border-line bg-card-2/70 p-4">
            <p className="eyebrow mb-1">{t.today.babyThisWeek}</p>
            <p className="text-sm leading-relaxed text-ink">{L(data.baby)}</p>
            <Button variant="secondary" className="mt-3 min-h-10 px-4 text-sm" onClick={() => navigate('learn', `week-${week}`)}>
              <BookOpen className="size-4 text-gold-bright" aria-hidden="true" />
              {t.common.readMore}
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="animate-rise space-y-3">
          <div className="rounded-[24px] border border-line bg-card-2/70 p-4">
            <p className="eyebrow mb-1">{t.learn.body}</p>
            <p className="text-sm leading-relaxed text-ink">{L(data.body)}</p>
          </div>
          <div className="card-blush flex items-start gap-3 p-4">
            <ClayIcon name="blossom" className="size-11 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="eyebrow mb-1 flex items-center gap-1">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {t.learn.tip}
              </p>
              <p className="text-sm leading-relaxed text-ink">{L(data.tip)}</p>
            </div>
          </div>
          <Button variant="secondary" className="min-h-10 px-4 text-sm" onClick={() => navigate('learn', `week-${week}`)}>
            <BookOpen className="size-4 text-gold-bright" aria-hidden="true" />
            {t.common.readMore}
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      )}

    </Card>
  );
}

/* ---------------- Daily care Bento ---------------- */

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
      <CardTitle icon={<ClayIcon name="blossom" className="size-6" />}>{t.today.dailyCare}</CardTitle>

      {/* Hydration row */}
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-50 shadow-[var(--shadow-pill)] dark:bg-sky-950/60">
          <ClayIcon name="droplet" className="size-9" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold text-ink">{t.today.hydration}</p>
          <p className="tabular text-sm font-semibold text-muted" aria-live="polite">
            {t.today.glasses(log.water, goal)}
          </p>
        </div>
        <IconButton label={t.today.removeGlass} onClick={() => setWater(log.water - 1)} disabled={log.water === 0} className="border border-line bg-card-2 disabled:opacity-40">
          <Minus />
        </IconButton>
        <IconButton label={t.today.addGlass} onClick={() => setWater(log.water + 1)} className="btn-clay">
          <Plus />
        </IconButton>
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {Array.from({ length: goal }, (_, i) => (
          <span
            key={i}
            className={cx(
              'h-2.5 flex-1 rounded-full transition-all duration-300',
              i < log.water
                ? 'bg-gradient-to-r from-sky-400 to-cyan-400 shadow-[0_2px_6px_rgb(56_189_248/0.35)]'
                : 'bg-card-2 border border-line',
            )}
          />
        ))}
      </div>

      {/* Prenatal supplements 2x2 Bento pills */}
      <p className="mt-5 mb-2.5 flex items-center gap-2 font-extrabold text-ink">
        <ClayIcon name="capsule" className="size-6" />
        {t.today.supplements}
      </p>
      <div className="grid grid-cols-2 gap-2.5">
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
                'flex min-h-16 min-w-0 items-center gap-2.5 rounded-[22px] border px-3 py-2 text-left transition active:scale-[0.97]',
                on
                  ? 'pill-safe'
                  : 'border-line bg-card-2/80 text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.5)] hover:bg-gold-soft/50',
              )}
            >
              <span
                className={cx(
                  'grid size-7 shrink-0 place-items-center rounded-full border-2 transition',
                  on ? 'border-emerald bg-emerald text-white shadow-[0_4px_10px_rgb(34_197_94/0.35)]' : 'border-line bg-card',
                )}
                aria-hidden="true"
              >
                {on && <Check className="size-4" strokeWidth={3} />}
              </span>
              <span className="min-w-0">
                <span className="block text-sm leading-tight font-bold text-ink">{L(s.label)}</span>
                <span className="block text-[0.7rem] leading-tight text-muted">{L(s.hint)}</span>
              </span>
            </button>
          );
        })}
      </div>

      {complete && (
        <p className="mt-4 rounded-full border border-emerald/25 bg-sage-soft p-3 text-center text-sm font-bold text-sage animate-rise">
          {t.today.allDone}
        </p>
      )}
      <PetalConfetti fire={fire} />
    </Card>
  );
}

/* ---------------- Daily encouragement note ---------------- */

function Encouragement() {
  const { t, L } = useSettings();
  const note = useMemo(() => {
    const now = new Date();
    const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000);
    return ENCOURAGEMENTS[dayOfYear % ENCOURAGEMENTS.length];
  }, []);
  return (
    <Card tone="blush" className="relative flex items-start gap-3.5 overflow-hidden">
      <ClayIcon name="blossom" className="mt-0.5 size-12 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="eyebrow">{t.today.encouragement}</p>
        <p className="mt-1 font-display text-lg leading-snug font-bold text-ink">“{L(note)}”</p>
      </div>
    </Card>
  );
}
