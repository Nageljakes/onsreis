import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { IconButton, PageHeading } from '../../components/ui';
import { BloomieMascot, ClayIcon, type ClayIconName } from '../../components/art/ClayArt';
import type { Tab } from '../../lib/router';
import { useSettings } from '../../state/SettingsContext';
import { Appointments } from './Appointments';
import { CanI } from './canI/CanI';
import { Checklists } from './Checklists';
import { ContractionTimer } from './ContractionTimer';
import { KickCounter } from './KickCounter';
import { Vitals } from './Vitals';
import { Garden } from './garden/Garden';
import { GrowingSunflower } from '../../components/art/GrowingSunflower';
import { getStatus } from '../../lib/pregnancy';

type ToolId = 'garden' | 'canI' | 'vitals' | 'kicks' | 'contractions' | 'appointments' | 'checklists';
const TOOL_IDS: ToolId[] = ['garden', 'canI', 'vitals', 'kicks', 'contractions', 'appointments', 'checklists'];
const GRID_IDS: ToolId[] = ['vitals', 'kicks', 'contractions', 'appointments'];

const CLAY_ICONS: Record<ToolId, ClayIconName> = {
  garden: 'blossom',
  canI: 'scanner',
  vitals: 'vitals',
  kicks: 'footprint',
  contractions: 'timer',
  appointments: 'calendar',
  checklists: 'bag',
};

const isTool = (s: string | undefined): s is ToolId => !!s && (TOOL_IDS as string[]).includes(s);

export function Tools({ sub, navigate }: { sub?: string; navigate: (tab: Tab, sub?: string) => void }) {
  const { t, L, settings } = useSettings();
  const status = getStatus(settings);

  const meta: Record<ToolId, { title: string; desc: string }> = {
    garden: {
      title: L({ en: 'My Sunflower', af: 'My Sonneblom' }),
      desc: L({ en: 'Grow it with baby, care for it daily & find a little treat', af: "Laat dit saam met baba groei, versorg dit daagliks en vind 'n klein verrassing" }),
    },
    canI: { title: t.tools.canI, desc: t.tools.canIDesc },
    vitals: { title: t.tools.vitals, desc: t.tools.vitalsDesc },
    kicks: { title: t.tools.kicks, desc: t.tools.kicksDesc },
    contractions: { title: t.tools.contractions, desc: t.tools.contractionsDesc },
    appointments: { title: t.tools.appointments, desc: t.tools.appointmentsDesc },
    checklists: { title: t.tools.checklists, desc: t.tools.checklistsDesc },
  };

  if (isTool(sub)) {
    return (
      <div className="animate-rise">
        <div className="mb-4 flex items-center gap-2">
          <IconButton label={t.common.back} onClick={() => navigate('tools')} className="border border-line bg-card text-gold-bright shadow-[var(--shadow-pill)]">
            <ChevronLeft />
          </IconButton>
          <div className="min-w-0">
            <p className="eyebrow">{t.tools.title}</p>
            <h1 className="text-[1.6rem] font-extrabold tracking-[-0.03em]">{meta[sub].title}</h1>
          </div>
        </div>
        {sub === 'garden' && <Garden navigate={navigate} />}
        {sub === 'canI' && <CanI />}
        {sub === 'vitals' && <Vitals />}
        {sub === 'kicks' && <KickCounter />}
        {sub === 'contractions' && <ContractionTimer />}
        {sub === 'appointments' && <Appointments />}
        {sub === 'checklists' && <Checklists />}
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <PageHeading title={t.tools.title} />

      {/* Asymmetric Soft Bento Grid */}
      <div className="space-y-3.5">
        {/* Featured card: the sunflower garden mini-game */}
        <button
          type="button"
          onClick={() => navigate('tools', 'garden')}
          className="card-sunny group flex w-full items-center gap-4 p-4 text-left transition hover:shadow-lift active:scale-[0.98] sm:p-5"
        >
          <span className="grid h-24 w-20 shrink-0 place-items-center rounded-[22px] bg-card/80 p-1.5 shadow-[var(--shadow-pill)]">
            <GrowingSunflower
              week={status ? Math.min(40, Math.max(4, status.week + status.day / 7)) : 4}
              variant="golden"
              showSun={false}
              className="h-full w-full"
              title={meta.garden.title}
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-gold-soft px-2.5 py-0.5 text-[0.7rem] font-bold text-gold">
              🌻 {L({ en: 'Mini-game', af: 'Minispeletjie' })}
            </span>
            <span className="block font-display text-xl leading-tight font-extrabold tracking-[-0.02em] text-ink">{meta.garden.title}</span>
            <span className="mt-1 block text-sm text-muted">{meta.garden.desc}</span>
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card text-gold-bright shadow-[var(--shadow-pill)] transition group-hover:translate-x-0.5">
            <ChevronRight className="size-5" aria-hidden="true" />
          </span>
        </button>

        {/* Hero featured card: Can I…? safety scanner with peeking mascot */}
        <div className="relative mt-6">
          <BloomieMascot
            variant="peek"
            className="pointer-events-none absolute -top-9 right-5 z-10 w-[76px] drop-shadow-[0_6px_14px_rgb(255_77_121/0.2)]"
          />
          <button
            type="button"
            onClick={() => navigate('tools', 'canI')}
            className="card-blush group flex w-full items-center gap-4 p-5 text-left transition hover:shadow-lift active:scale-[0.98]"
          >
            <div className="scanner-brackets grid size-20 shrink-0 place-items-center rounded-[22px] bg-card p-2 shadow-[var(--shadow-pill)]">
              <ClayIcon name="scanner" className="size-full transition-transform duration-200 group-hover:scale-105" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="pill-safe mb-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold">
                <CheckCircle2 className="size-3.5 text-emerald" aria-hidden="true" />
                {L({ en: 'Safe checker', af: 'Veiligheidstoets' })}
              </span>
              <span className="block font-display text-xl leading-tight font-extrabold tracking-[-0.02em] text-ink">
                {meta.canI.title}
              </span>
              <span className="mt-1 block text-sm text-muted">{meta.canI.desc}</span>
            </div>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card text-gold-bright shadow-[var(--shadow-pill)] transition group-hover:translate-x-0.5">
              <ChevronRight className="size-5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* 2-Column Bento Tiles */}
        <ul className="grid grid-cols-2 gap-3.5">
          {GRID_IDS.map((id) => (
            <li key={id} className="flex min-w-0">
              <button
                type="button"
                onClick={() => navigate('tools', id)}
                className="card linen group flex min-h-40 w-full min-w-0 flex-col justify-between p-4 text-left transition hover:shadow-lift active:scale-[0.98] sm:p-5"
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <span className="grid size-14 shrink-0 place-items-center rounded-[20px] bg-card-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]">
                    <ClayIcon name={CLAY_ICONS[id]} className="size-12 transition-transform duration-200 group-hover:scale-105" />
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-card-2 text-muted transition group-hover:bg-gold-soft group-hover:text-gold-bright">
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-3 min-w-0">
                  <span className="block font-display text-[1rem] leading-tight font-extrabold tracking-[-0.015em] text-ink [overflow-wrap:break-word]">
                    {meta[id].title}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-muted">{meta[id].desc}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {/* Wide bottom Bento card: Checklists */}
        <button
          type="button"
          onClick={() => navigate('tools', 'checklists')}
          className="card linen group flex w-full items-center gap-4 p-4 text-left transition hover:shadow-lift active:scale-[0.98] sm:p-5"
        >
          <span className="grid size-15 shrink-0 place-items-center rounded-[22px] bg-card-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.7)]">
            <ClayIcon name="bag" className="size-13 transition-transform duration-200 group-hover:scale-105" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg leading-tight font-extrabold tracking-[-0.02em] text-ink">
              {meta.checklists.title}
            </span>
            <span className="mt-0.5 block text-sm text-muted">{meta.checklists.desc}</span>
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card-2 text-muted transition group-hover:bg-gold-soft group-hover:text-gold-bright">
            <ChevronRight className="size-5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
