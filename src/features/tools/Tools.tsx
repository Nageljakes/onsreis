import type { ReactNode } from 'react';
import { CalendarHeart, ChevronLeft, ChevronRight, Footprints, HeartPulse, ListChecks, ShieldQuestion, Timer } from 'lucide-react';
import { IconButton, PageHeading } from '../../components/ui';
import type { Tab } from '../../lib/router';
import { useSettings } from '../../state/SettingsContext';
import { Appointments } from './Appointments';
import { CanI } from './canI/CanI';
import { Checklists } from './Checklists';
import { ContractionTimer } from './ContractionTimer';
import { KickCounter } from './KickCounter';
import { Vitals } from './Vitals';

type ToolId = 'canI' | 'vitals' | 'kicks' | 'contractions' | 'appointments' | 'checklists';
const TOOL_IDS: ToolId[] = ['canI', 'vitals', 'kicks', 'contractions', 'appointments', 'checklists'];

const ICONS: Record<ToolId, ReactNode> = {
  canI: <ShieldQuestion aria-hidden="true" />,
  vitals: <HeartPulse aria-hidden="true" />,
  kicks: <Footprints aria-hidden="true" />,
  contractions: <Timer aria-hidden="true" />,
  appointments: <CalendarHeart aria-hidden="true" />,
  checklists: <ListChecks aria-hidden="true" />,
};

const isTool = (s: string | undefined): s is ToolId => !!s && (TOOL_IDS as string[]).includes(s);

export function Tools({ sub, navigate }: { sub?: string; navigate: (tab: Tab, sub?: string) => void }) {
  const { t } = useSettings();

  const meta: Record<ToolId, { title: string; desc: string }> = {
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
        <div className="mb-4 flex items-center gap-1">
          <IconButton label={t.common.back} onClick={() => navigate('tools')} className="-ml-3 text-gold">
            <ChevronLeft />
          </IconButton>
          <div className="min-w-0">
            <p className="eyebrow">{t.tools.title}</p>
            <h1 className="text-[1.6rem] font-semibold">{meta[sub].title}</h1>
          </div>
        </div>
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
      <ul className="grid gap-3 sm:grid-cols-2">
        {TOOL_IDS.map((id) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => navigate('tools', id)}
              className="card linen flex min-h-24 w-full items-center gap-4 p-4 text-left transition hover:shadow-lift active:scale-[0.99]"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-soft text-gold [&>svg]:size-7">{ICONS[id]}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold leading-tight">{meta[id].title}</span>
                <span className="mt-0.5 block text-sm text-muted">{meta[id].desc}</span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
