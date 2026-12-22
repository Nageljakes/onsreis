import { useEffect, useRef, useState } from 'react';
import { Check, ChevronRight, Gift, Info, RotateCcw, Sparkles } from 'lucide-react';
import { useSettings } from '../../../state/SettingsContext';
import { Button, Card, CardTitle, cx } from '../../../components/ui';
import { CalmBreathModal } from '../../../components/ui/CalmBreathModal';
import { PetalConfetti } from '../../../components/ui/PetalConfetti';
import { GrowingSunflower, stageForWeek, type SunflowerStage } from '../../../components/art/GrowingSunflower';
import { getStatus } from '../../../lib/pregnancy';
import type { Tab } from '../../../lib/router';
import type { GardenTaskId } from '../../../types';
import { BABY_FACTS, GARDEN_TASKS, LOVE_NOTES, PERSONAL_NOTES, STAGE_INFO, VISITORS } from './gardenData';
import { markGardenTask, TASKS_PER_DAY, useGarden } from './useGarden';

type Nav = (tab: Tab, sub?: string) => void;

const STAGES: SunflowerStage[] = ['seed', 'sprout', 'stalk', 'bud', 'bloom'];
const STAGE_START: Record<SunflowerStage, number> = { seed: 4, sprout: 8, stalk: 14, bud: 28, bloom: 36 };
const STAGE_PEEK_WEEK: Record<SunflowerStage, number> = { seed: 6, sprout: 11, stalk: 22, bud: 32, bloom: 39 };
const STAGE_KEY = 'sunbloom.garden.lastStage';

/** Sparkle positions (in the flower's SVG coordinates), two per finished task. */
const SPARKLES: [number, number, number][] = [
  [46, 92, 7],
  [156, 120, 6],
  [58, 150, 5.5],
  [150, 62, 6.5],
  [34, 40, 5],
  [170, 168, 5],
];

function Sparkle({ x, y, s, i }: { x: number; y: number; s: number; i: number }) {
  const d = `M ${x} ${y - s} Q ${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q ${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q ${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q ${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s} Z`;
  return <path d={d} fill="#FFC21A" className="garden-twinkle" style={{ animationDelay: `${i * 0.45}s`, transformOrigin: `${x}px ${y}px` }} />;
}

export function Garden({ navigate }: { navigate: Nav }) {
  const { settings, L } = useSettings();
  const status = getStatus(settings);
  const week = status ? Math.min(40, Math.max(4, status.week + status.day / 7)) : 4;
  const stage = stageForWeek(Math.floor(week));
  const { loading, tasks, isDone, doneCount, garden, collected, visits, openTreat } = useGarden();

  const [peekStage, setPeekStage] = useState<SunflowerStage | null>(null);
  const shownStage = peekStage ?? stage;
  const shownWeek = peekStage && peekStage !== stage ? STAGE_PEEK_WEEK[peekStage] : week;
  const shownInfo = STAGE_INFO[shownStage];
  const peeking = peekStage !== null && peekStage !== stage;

  const [calmOpen, setCalmOpen] = useState(false);
  const [sunTaps, setSunTaps] = useState(0);
  const [fire, setFire] = useState(0);
  const [milestone, setMilestone] = useState<SunflowerStage | 'planted' | null>(null);
  const treatRef = useRef<HTMLDivElement>(null);
  const allDone = doneCount >= TASKS_PER_DAY;
  const sunDone = isDone('sun');

  // Celebrate once whenever the flower reaches a new stage (or is first planted).
  const hasDates = !!status;
  useEffect(() => {
    if (!hasDates) return;
    let last: string | null = null;
    try {
      last = localStorage.getItem(STAGE_KEY);
    } catch {
      /* private mode */
    }
    if (last === stage) return;
    setMilestone(last ? stage : 'planted');
    setFire(Date.now());
    try {
      localStorage.setItem(STAGE_KEY, stage);
    } catch {
      /* ignore */
    }
  }, [stage, hasDates]);

  // A soft petal shower the moment the last task of the day is finished.
  const prevDone = useRef<number | null>(null);
  useEffect(() => {
    if (loading) return;
    if (prevDone.current !== null && prevDone.current < TASKS_PER_DAY && doneCount >= TASKS_PER_DAY) setFire(Date.now());
    prevDone.current = doneCount;
  }, [doneCount, loading]);

  const tapSun = () => {
    const n = sunTaps + 1;
    setSunTaps(n);
    if (n >= 3 && !sunDone) markGardenTask('sun');
  };

  const onOpenTreat = async () => {
    await openTreat();
    requestAnimationFrame(() => treatRef.current?.focus());
  };

  const runTask = (id: GardenTaskId) => {
    const task = GARDEN_TASKS[id];
    if (id === 'sun') return tapSun();
    if (id === 'breeze') return setCalmOpen(true);
    if (id === 'read') return navigate('learn', status ? `week-${status.dataWeek}` : undefined);
    if (task.go) navigate(task.go.tab, task.go.sub);
  };

  const todaysVisitor = garden.treat?.kind === 'visitor' ? VISITORS.find((v) => v.id === garden.treat!.id) : undefined;
  const sparkleCount = Math.min(SPARKLES.length, doneCount * 2);
  const nextStage = STAGES[STAGES.indexOf(stage) + 1] as SunflowerStage | undefined;
  const daysToNext = status && nextStage ? Math.max(0, STAGE_START[nextStage] * 7 - status.gaDays) : null;

  return (
    <div className="space-y-4">
      {/* ---------- Hero: the sunflower ---------- */}
      <section className="card-sunny relative overflow-hidden p-4 sm:p-5" aria-labelledby="garden-stage">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-extrabold text-ink shadow-[var(--shadow-pill)]">
            <span aria-hidden="true">{shownInfo.emoji}</span>
            <span id="garden-stage">{L(shownInfo.name)}</span>
          </span>
          {peeking ? (
            <button
              type="button"
              onClick={() => setPeekStage(null)}
              className="inline-flex min-h-7 items-center gap-1 rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-gold shadow-[var(--shadow-pill)] transition active:scale-95"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              {L({ en: `Back to week ${status?.week ?? 4}`, af: `Terug na week ${status?.week ?? 4}` })}
            </button>
          ) : (
            status && (
              <span className="rounded-full bg-card/80 px-3 py-1 text-xs font-bold text-muted shadow-[var(--shadow-pill)]">
                {L({ en: `Week ${status.week}`, af: `Week ${status.week}` })}
              </span>
            )
          )}
          <span className="ml-auto rounded-full bg-card/80 px-3 py-1 text-xs font-bold text-muted shadow-[var(--shadow-pill)]">
            🌤️ {L({ en: `${visits} ${visits === 1 ? 'day' : 'days'} visited`, af: `${visits} ${visits === 1 ? 'dag' : 'dae'} besoek` })}
          </span>
        </div>

        <div className="relative mx-auto mt-2 aspect-[200/270] w-full max-w-[17rem]">
          {allDone && <div className="garden-glow pointer-events-none absolute inset-[8%] rounded-full" aria-hidden="true" />}
          <GrowingSunflower
            week={shownWeek}
            variant="golden"
            showSun={false}
            className="relative h-full w-full"
            title={L({ en: `Your sunflower: ${L(shownInfo.name)}`, af: `Jou sonneblom: ${L(shownInfo.name)}` })}
            extras={
              <g aria-hidden="true">
                {SPARKLES.slice(0, sparkleCount).map(([x, y, s], i) => (
                  <Sparkle key={i} x={x} y={y} s={s} i={i} />
                ))}
                {todaysVisitor && (
                  <text x={34} y={204} fontSize={22} textAnchor="middle" className="garden-visitor">
                    {todaysVisitor.emoji}
                  </text>
                )}
              </g>
            }
          />

          {/* Interactive sun: tap 3× to give sunshine */}
          <button
            type="button"
            onClick={tapSun}
            aria-label={L({ en: 'Give your sunflower sunshine (tap 3 times)', af: 'Gee jou sonneblom sonskyn (tik 3 keer)' })}
            className={cx(
              'absolute -top-1 right-0 grid size-16 place-items-center rounded-full transition active:scale-90',
              sunDone ? 'garden-sun-on' : '',
            )}
          >
            <svg viewBox="0 0 64 64" className="size-14" aria-hidden="true">
              <g className={cx(sunTaps > 0 && 'garden-rays')} key={sunTaps} style={{ transformOrigin: '32px 32px' }}>
                {Array.from({ length: 8 }, (_, i) => (
                  <rect key={i} x={30} y={3} width={4} height={10} rx={2} fill="#FFB300" opacity={sunDone || sunTaps > i % 3 ? 0.95 : 0.45} transform={`rotate(${i * 45} 32 32)`} />
                ))}
              </g>
              <circle cx={32} cy={32} r={14} fill="#FFC21A" />
              <ellipse cx={27} cy={26} rx={5} ry={3} fill="#FFFFFF" opacity={0.5} transform="rotate(-25 27 26)" />
              <circle cx={27.5} cy={33} r={1.8} fill="#6E3D1B" />
              <circle cx={36.5} cy={33} r={1.8} fill="#6E3D1B" />
              <path d="M 28.5 37.5 Q 32 40.5 35.5 37.5" stroke="#6E3D1B" strokeWidth={1.6} fill="none" strokeLinecap="round" />
            </svg>
          </button>

          {/* The daily treat: a small sealed envelope beside the pot */}
          {!garden.treat && (
            <button
              type="button"
              onClick={onOpenTreat}
              className="garden-envelope absolute right-1 bottom-[6%] inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-extrabold text-ink shadow-[var(--shadow-lift)] active:scale-95"
            >
              <span aria-hidden="true" className="text-base">💌</span>
              {L({ en: 'For you', af: 'Vir jou' })}
            </button>
          )}
        </div>

        <p className="mt-1 text-center text-sm text-muted">{L(shownInfo.line)}</p>
        {!status && (
          <div className="mt-3 text-center">
            <Button variant="secondary" className="min-h-10 px-4 text-sm" onClick={() => navigate('settings')}>
              {L({ en: 'Set your dates so it can grow with baby', af: 'Stel jou datums sodat dit saam met baba kan groei' })}
            </Button>
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          {sunDone ? L({ en: 'Sunshine given.', af: 'Sonskyn gegee.' }) : sunTaps > 0 ? `${sunTaps} / 3` : ''}
        </p>
      </section>

      {/* ---------- Milestone celebration (once per stage) ---------- */}
      {milestone && (
        <div className="card-blush flex items-start gap-3 p-4 animate-rise" role="status">
          <span className="text-3xl" aria-hidden="true">
            {milestone === 'planted' ? '🌰' : STAGE_INFO[milestone].emoji}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-extrabold text-ink">
              {milestone === 'planted'
                ? L({ en: 'Your sunflower is planted!', af: 'Jou sonneblom is geplant!' })
                : L({ en: `New stage: ${L(STAGE_INFO[milestone].name)}!`, af: `Nuwe stadium: ${L(STAGE_INFO[milestone].name)}!` })}
            </p>
            <p className="text-sm text-muted">
              {milestone === 'planted'
                ? L({ en: 'It will grow week by week with your baby. Pop in daily for a little treat.', af: "Dit sal week vir week saam met jou baba groei. Kom loer elke dag in vir 'n klein verrassing." })
                : L(STAGE_INFO[milestone].line)}
            </p>
          </div>
          <button type="button" onClick={() => setMilestone(null)} className="min-h-11 rounded-full px-3 text-sm font-bold text-gold-bright">
            {L({ en: 'Lovely', af: 'Pragtig' })}
          </button>
        </div>
      )}

      {/* ---------- Today's treat ---------- */}
      {garden.treat && (
        <div ref={treatRef} tabIndex={-1} className="garden-unfold outline-none">
          <TreatCard kind={garden.treat.kind} id={garden.treat.id} />
        </div>
      )}

      {/* ---------- Daily care ---------- */}
      <Card>
        <CardTitle
          icon={<Sparkles />}
          action={
            <span className={cx('rounded-full px-3 py-1 text-xs font-extrabold tabular', allDone ? 'pill-safe' : 'bg-gold-soft text-gold')}>
              {doneCount} / {TASKS_PER_DAY}
            </span>
          }
        >
          {L({ en: "Today's sunflower care", af: 'Vandag se sonneblomsorg' })}
        </CardTitle>
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-card-2" aria-hidden="true">
          <div
            className={cx('h-full rounded-full transition-[width] duration-500', allDone ? 'bg-emerald' : 'bg-gold-bright')}
            style={{ width: `${(doneCount / TASKS_PER_DAY) * 100}%` }}
          />
        </div>
        <ul className="space-y-2.5">
          {tasks.map((id) => {
            const task = GARDEN_TASKS[id];
            const done = isDone(id);
            return (
              <li key={id} className={cx('flex items-center gap-3 rounded-[22px] border p-3', done ? 'border-emerald/25 bg-emerald-soft/50' : 'border-line bg-card-2/60')}>
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-card text-xl shadow-[var(--shadow-pill)]" aria-hidden="true">
                  {task.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cx('text-[0.95rem] leading-tight font-extrabold', done ? 'text-emerald-ink' : 'text-ink')}>{L(task.title)}</p>
                  <p className="mt-0.5 text-xs text-muted">{L(task.hint)}</p>
                </div>
                {done ? (
                  <span className="pill-safe garden-pop inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-extrabold">
                    <Check className="size-4" aria-hidden="true" />
                    {L({ en: 'Done', af: 'Klaar' })}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => runTask(id)}
                    className="btn-clay inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full px-3.5 text-xs font-extrabold"
                  >
                    {id === 'sun' ? L({ en: 'Tap', af: 'Tik' }) : id === 'breeze' ? L({ en: 'Breathe', af: 'Asem' }) : L({ en: 'Go', af: 'Gaan' })}
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-center text-sm font-semibold text-muted" aria-live="polite">
          {allDone
            ? L({ en: 'Your sunflower is glowing today ✨ See you tomorrow!', af: 'Jou sonneblom gloei vandag ✨ Sien jou môre!' })
            : L({ en: 'Each one adds a little sparkle. No pressure — it grows either way.', af: "Elkeen voeg 'n bietjie glinster by. Geen druk nie — dit groei in elk geval." })}
        </p>
      </Card>

      {/* ---------- Growth journey ---------- */}
      <Card>
        <CardTitle icon={<span aria-hidden="true">🌻</span>}>{L({ en: 'Growing with baby', af: 'Groei saam met baba' })}</CardTitle>
        <p className="mb-2.5 text-xs text-muted">
          {L({ en: 'Tap any stage to peek ahead.', af: "Tik op 'n stadium om vooruit te loer." })}
        </p>
        <ol className="grid grid-cols-5 gap-1.5">
          {STAGES.map((s) => {
            const idx = STAGES.indexOf(s);
            const cur = STAGES.indexOf(stage);
            const state = idx < cur ? 'past' : idx === cur ? 'now' : 'next';
            const selected = shownStage === s;
            return (
              <li key={s} aria-current={state === 'now' ? 'step' : undefined} className="min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    setPeekStage(s === stage ? null : s);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-pressed={selected}
                  className={cx(
                    'flex w-full flex-col items-center rounded-[18px] px-1 py-2 text-center transition active:scale-95',
                    state === 'now'
                      ? 'btn-clay text-white'
                      : state === 'past'
                        ? 'bg-emerald-soft/70 text-emerald-ink'
                        : 'bg-card-2 text-muted hover:text-ink',
                    selected && state !== 'now' && 'ring-2 ring-gold-bright/50',
                  )}
                >
                  <span className={cx('text-xl', state === 'next' && !selected && 'opacity-50 grayscale')} aria-hidden="true">
                    {STAGE_INFO[s].emoji}
                  </span>
                  <span className="mt-0.5 w-full text-[0.65rem] leading-tight font-extrabold">{L(STAGE_INFO[s].short)}</span>
                  <span className="text-[0.6rem] font-semibold opacity-80 tabular">{STAGE_INFO[s].weeks}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {nextStage && daysToNext != null && (
          <p className="mt-3 text-sm text-muted">
            {L({
              en: `${STAGE_INFO[nextStage].emoji} ${L(STAGE_INFO[nextStage].name)} in ${daysToNext} ${daysToNext === 1 ? 'day' : 'days'}`,
              af: `${STAGE_INFO[nextStage].emoji} ${L(STAGE_INFO[nextStage].name)} oor ${daysToNext} ${daysToNext === 1 ? 'dag' : 'dae'}`,
            })}
          </p>
        )}
      </Card>

      {/* ---------- Visitors collection ---------- */}
      <Card>
        <CardTitle
          icon={<Gift />}
          action={
            <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-extrabold text-gold tabular">
              {collected.length} / {VISITORS.length}
            </span>
          }
        >
          {L({ en: 'Garden visitors', af: 'Tuinbesoekers' })}
        </CardTitle>
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {VISITORS.map((v) => {
            const has = collected.includes(v.id);
            return (
              <li
                key={v.id}
                className={cx('flex min-w-0 flex-col items-center rounded-[18px] border p-2 text-center', has ? 'border-line bg-card shadow-[var(--shadow-pill)]' : 'border-dashed border-line bg-card-2/50')}
              >
                <span className={cx('text-2xl', !has && 'opacity-25 grayscale')} aria-hidden="true">
                  {v.emoji}
                </span>
                <span className="mt-0.5 w-full truncate text-[0.62rem] font-bold text-muted">{has ? L(v.name) : '?'}</span>
                <span className="sr-only">{has ? '' : L({ en: 'Not visited yet', af: 'Nog nie besoek nie' })}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-muted">
          {L({ en: 'Some days a little visitor stops by with your treat.', af: "Party dae kom 'n klein besoeker saam met jou verrassing." })}
        </p>
      </Card>

      <p className="flex items-start gap-2 px-1 text-xs text-muted">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        {L({
          en: 'Your sunflower never wilts — it grows with your pregnancy, and care tasks just add sparkle. Notes and facts are for fun, not medical advice.',
          af: 'Jou sonneblom verwelk nooit nie — dit groei saam met jou swangerskap, en sorgtake voeg net glinster by. Notas en feite is vir pret, nie mediese advies nie.',
        })}
      </p>

      <CalmBreathModal open={calmOpen} onClose={() => setCalmOpen(false)} />
      <PetalConfetti fire={fire} tone="golden" />
    </div>
  );
}

function TreatCard({ kind, id }: { kind: 'note' | 'fact' | 'visitor'; id: string }) {
  const { L } = useSettings();
  if (kind === 'visitor') {
    const v = VISITORS.find((x) => x.id === id);
    if (!v) return null;
    return (
      <div className="card-sunny flex items-center gap-4 p-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-[22px] bg-card text-4xl shadow-[var(--shadow-pill)]" aria-hidden="true">
          {v.emoji}
        </span>
        <div className="min-w-0">
          <p className="eyebrow">{L({ en: 'A visitor arrived!', af: "'n Besoeker het opgedaag!" })}</p>
          <p className="text-lg leading-tight font-extrabold text-ink">{L(v.name)}</p>
          <p className="mt-0.5 text-sm text-muted">{L(v.line)}</p>
        </div>
      </div>
    );
  }
  const list = kind === 'fact' ? BABY_FACTS : [...PERSONAL_NOTES, ...LOVE_NOTES];
  const item = list.find((x) => x.id === id);
  if (!item) return null;
  const personal = PERSONAL_NOTES.some((p) => p.id === id);
  return (
    <figure className="card-blush relative overflow-hidden p-5">
      <span className="pointer-events-none absolute -top-3 -right-2 text-6xl opacity-15" aria-hidden="true">
        {kind === 'fact' ? '👶' : '💌'}
      </span>
      <p className="eyebrow mb-1.5">
        {kind === 'fact'
          ? L({ en: 'Little wonder of the day', af: 'Klein wonder van die dag' })
          : personal
            ? L({ en: 'A note just for you', af: "'n Nota net vir jou" })
            : L({ en: "Today's note", af: 'Vandag se nota' })}
      </p>
      <blockquote className="text-[1.05rem] leading-snug font-bold text-ink">{L(item.text)}</blockquote>
    </figure>
  );
}
