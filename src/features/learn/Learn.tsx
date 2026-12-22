import { useEffect, useState } from 'react';
import { AlertTriangle, Baby, BookMarked, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, Flower2, Phone, Stethoscope, Sparkles } from 'lucide-react';
import { useSettings } from '../../state/SettingsContext';
import { Card, Chip, PageHeading, Segmented, cx } from '../../components/ui';
import { BabySizeArt } from '../../components/art/BabySizeArt';
import { BotanicalSprig } from '../../components/art/GrowingSunflower';
import { getWeek } from '../../data/weeksData';
import { RESEARCH, RESEARCH_BY_ID, type ResearchTopic, type SourceOrg } from '../../data/research';
import { RED_FLAGS } from '../../data/content';
import { getStatus, MAX_WEEK, MIN_WEEK } from '../../lib/pregnancy';
import { fmtLength, fmtWeight } from '../../lib/format';
import type { Tab } from '../../lib/router';
import type { ResearchId, Trimester } from '../../types';
import { markGardenTask } from '../tools/garden/useGarden';

type Nav = (tab: Tab, sub?: string) => void;
type View = 'week' | 'library' | 'redflags';

function parseSub(sub?: string): { view: View; week?: number; topic?: ResearchId } {
  if (sub === 'library') return { view: 'library' };
  if (sub === 'redflags') return { view: 'redflags' };
  if (sub?.startsWith('topic-')) return { view: 'library', topic: sub.slice(6) as ResearchId };
  if (sub?.startsWith('week-')) {
    const w = Number(sub.slice(5));
    if (Number.isFinite(w)) return { view: 'week', week: Math.min(MAX_WEEK, Math.max(MIN_WEEK, w)) };
  }
  return { view: 'week' };
}

export function Learn({ sub, navigate }: { sub?: string; navigate: Nav }) {
  const { t, settings } = useSettings();
  const parsed = parseSub(sub);
  const status = getStatus(settings);
  const view = parsed.view;

  return (
    <div className="flex flex-col gap-4">
      <PageHeading eyebrow={status ? t.common.weekDay(status.week, status.day) : undefined} title={t.learn.title} />
      <Segmented<View>
        label={t.learn.title}
        value={view}
        onChange={(v) => navigate('learn', v === 'week' ? undefined : v)}
        options={[
          { value: 'week', label: t.learn.weekGuide },
          { value: 'library', label: t.learn.library },
          { value: 'redflags', label: t.learn.redFlags },
        ]}
      />
      {view === 'week' && <WeekGuide initialWeek={parsed.week ?? status?.dataWeek ?? 12} currentWeek={status?.dataWeek} navigate={navigate} />}
      {view === 'library' && <Library openTopic={parsed.topic} />}
      {view === 'redflags' && <RedFlagsCard />}
      <p className="px-1 text-xs text-muted">{t.common.disclaimer}</p>
    </div>
  );
}

/* ---------------- Week guide ---------------- */

function WeekGuide({ initialWeek, currentWeek, navigate }: { initialWeek: number; currentWeek?: number; navigate: Nav }) {
  const { t, L } = useSettings();
  const [week, setWeek] = useState(initialWeek);
  useEffect(() => setWeek(initialWeek), [initialWeek]);
  // Reading the current week's guide ticks the garden's "read" task.
  useEffect(() => {
    if (currentWeek != null && week === currentWeek) markGardenTask('read');
  }, [week, currentWeek]);
  const d = getWeek(week);

  const go = (w: number) => {
    setWeek(w);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sections = [
    { key: 'baby', icon: <Baby />, title: t.learn.baby, body: L(d.baby), tone: 'bg-gold-soft text-gold' },
    { key: 'body', icon: <Flower2 />, title: t.learn.body, body: L(d.body), tone: 'bg-sage-soft text-sage' },
    { key: 'tip', icon: <Sparkles />, title: t.learn.tip, body: L(d.tip), tone: 'bg-gold-soft text-gold' },
    { key: 'clinical', icon: <Stethoscope />, title: t.learn.clinical, body: L(d.clinical), tone: 'bg-sage-soft text-sage' },
  ];

  return (
    <>
      <Card tone="blush" className="relative overflow-hidden">
        <BotanicalSprig className="pointer-events-none absolute -top-1 -right-2 h-20 w-auto text-gold/25" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.learn.prevWeek}
            disabled={week <= MIN_WEEK}
            onClick={() => go(week - 1)}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-card shadow-[var(--shadow-pill)] transition active:scale-95 disabled:opacity-35"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="eyebrow">{week === currentWeek ? t.today.thisWeek : t.common.trimesterN(week < 14 ? 1 : week < 28 ? 2 : 3)}</p>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">{t.common.weekN(week)}</h2>
          </div>
          <button
            type="button"
            aria-label={t.learn.nextWeek}
            disabled={week >= MAX_WEEK}
            onClick={() => go(week + 1)}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-card shadow-[var(--shadow-pill)] transition active:scale-95 disabled:opacity-35"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div key={week} className="mt-4 flex items-center gap-4 animate-rise">
          <div className="grid size-24 shrink-0 place-items-center rounded-[24px] border border-line bg-card p-2 shadow-[var(--shadow-pill)]">
            <BabySizeArt art={d.art} className="max-h-full w-auto max-w-full" title={L(d.size)} />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-muted">{t.today.sizeOfShort}</p>
            <p className="font-display text-xl leading-tight font-extrabold">{L(d.size)}</p>
            <p className="tabular mt-1 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-0.5 text-xs font-bold text-muted">
              <span className="text-gold">{fmtLength(d.lengthCm)}</span> ({d.measure === 'crl' ? t.today.crl : t.today.ch}) · <span className="text-gold">{fmtWeight(d.weightG, t.today.under1g)}</span>
            </p>
          </div>
        </div>
        {currentWeek != null && week !== currentWeek && (
          <div className="mt-3">
            <Chip onClick={() => go(currentWeek)}>{t.today.backToToday}</Chip>
          </div>
        )}
      </Card>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {sections.map((s) => (
          <Card key={`${week}-${s.key}`} as="article" className="animate-rise">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className={cx('grid size-9 place-items-center rounded-2xl [&>svg]:size-[18px]', s.tone)}>{s.icon}</span>
              <h3 className="text-[1.05rem] font-extrabold tracking-[-0.015em]">{s.title}</h3>
            </div>
            <p className="text-[0.95rem] leading-relaxed">{s.body}</p>
          </Card>
        ))}
      </div>

      {d.research && d.research.length > 0 && (
        <Card>
          <p className="eyebrow mb-2">{t.learn.related}</p>
          <div className="flex flex-wrap gap-2">
            {d.research.map((id) => (
              <Chip key={id} onClick={() => navigate('learn', `topic-${id}`)}>
                <BookMarked aria-hidden="true" />
                {L(RESEARCH_BY_ID[id].title)}
              </Chip>
            ))}
          </div>
        </Card>
      )}
    </>
  );
}

/* ---------------- Research library ---------------- */

const ORG_TONE: Record<SourceOrg, string> = {
  WHO: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200',
  ACOG: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200',
  RCOG: 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200',
  'SA NDoH': 'bg-sage-soft text-sage',
  PubMed: 'bg-gold-soft text-ink',
  NCBI: 'bg-gold-soft text-ink',
};

function Library({ openTopic }: { openTopic?: ResearchId }) {
  const { t } = useSettings();
  const [tri, setTri] = useState<Trimester | 0>(0);
  const [open, setOpen] = useState<ResearchId | null>(openTopic ?? null);

  useEffect(() => {
    if (!openTopic) return;
    setOpen(openTopic);
    setTri(0);
    requestAnimationFrame(() => document.getElementById(`topic-${openTopic}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [openTopic]);

  const topics = RESEARCH.filter((r) => !tri || r.trimester === tri);

  return (
    <>
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t.learn.library}>
        <Chip active={tri === 0} onClick={() => setTri(0)}>
          {t.learn.filterAll}
        </Chip>
        {([1, 2, 3] as const).map((n) => (
          <Chip key={n} active={tri === n} onClick={() => setTri(n)}>
            {t.common.trimesterN(n)}
          </Chip>
        ))}
      </div>
      {topics.map((r) => (
        <TopicCard key={r.id} topic={r} open={open === r.id} onToggle={() => setOpen(open === r.id ? null : r.id)} />
      ))}
    </>
  );
}

function TopicCard({ topic, open, onToggle }: { topic: ResearchTopic; open: boolean; onToggle: () => void }) {
  const { t, L, lang } = useSettings();
  const orgs = Array.from(new Set(topic.sources.map((s) => s.org)));
  const panelId = `panel-${topic.id}`;

  return (
    <Card as="article" className="scroll-mt-24 p-0 sm:p-0">
      <div id={`topic-${topic.id}`} className="scroll-mt-24">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle} className="flex w-full items-start gap-3 p-4 text-left">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-card-2 px-2 py-0.5 text-xs font-bold text-muted">
                {t.learn.filterT(topic.trimester)} · {topic.weeks} {lang === 'af' ? 'w' : 'wk'}
              </span>
              {orgs.map((o) => (
                <span key={o} className={cx('rounded-full px-2 py-0.5 text-xs font-bold', ORG_TONE[o])}>
                  {o}
                </span>
              ))}
            </div>
            <h3 className="text-lg leading-snug font-semibold">{L(topic.title)}</h3>
            {!open && <p className="mt-1 line-clamp-2 text-sm text-muted">{L(topic.summary)}</p>}
          </div>
          <ChevronDown className={cx('mt-1 size-5 shrink-0 text-muted transition-transform', open && 'rotate-180')} aria-hidden="true" />
        </button>
        {open && (
          <div id={panelId} className="animate-rise px-4 pb-4">
            <p className="leading-relaxed">{L(topic.summary)}</p>
            <p className="eyebrow mt-4 mb-2">{t.learn.keyPoints}</p>
            <ul className="flex flex-col gap-2">
              {topic.points[lang].map((p, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-4 mb-2">{t.learn.deepLinks}</p>
            <ul className="flex flex-col gap-2">
              {topic.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-2 rounded-2xl border border-line bg-card-2 px-3 py-2 text-sm transition hover:bg-gold-soft"
                  >
                    <span className={cx('shrink-0 rounded-full px-2 py-0.5 text-xs font-bold', ORG_TONE[s.org])}>{s.org}</span>
                    <span className="min-w-0 flex-1">{s.label}</span>
                    <ExternalLink className="size-4 shrink-0 text-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
}

/* ---------------- Red flags ---------------- */

export function RedFlagsCard() {
  const { t, L } = useSettings();
  return (
    <section className="card overflow-hidden border-danger/40 p-0">
      <div className="flex items-center gap-3 bg-danger px-4 py-3 text-white">
        <AlertTriangle className="size-6 shrink-0" aria-hidden="true" />
        <h2 className="text-lg font-semibold">{t.redFlags.title}</h2>
      </div>
      <div className="p-4">
        <p className="text-sm text-muted">{t.redFlags.intro}</p>
        <ul className="mt-3 flex flex-col gap-3">
          {RED_FLAGS.map((f, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-danger-soft text-xs font-extrabold text-danger">{i + 1}</span>
              <div>
                <p className="font-bold">{L(f.title)}</p>
                <p className="text-sm text-muted">{L(f.detail)}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a href="tel:112" className="btn-clay flex min-h-12 items-center justify-center gap-2 rounded-full font-bold active:scale-[0.97]">
            <Phone className="size-5" aria-hidden="true" />
            112
          </a>
          <a href="tel:10177" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-danger/25 bg-danger-soft font-bold text-danger active:scale-[0.97]">
            <Phone className="size-5" aria-hidden="true" />
            10177
          </a>
        </div>
        <p className="mt-3 text-sm">{t.redFlags.goTo}</p>
      </div>
    </section>
  );
}
