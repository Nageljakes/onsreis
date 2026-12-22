import { ChevronRight } from 'lucide-react';
import { useSettings } from '../../../state/SettingsContext';
import { GrowingSunflower, stageForWeek } from '../../../components/art/GrowingSunflower';
import { getStatus } from '../../../lib/pregnancy';
import type { Tab } from '../../../lib/router';
import { STAGE_INFO } from './gardenData';
import { TASKS_PER_DAY, useGarden } from './useGarden';

/** Small Today-screen card that invites Claudia back to her sunflower. */
export function GardenTeaser({ navigate }: { navigate: (tab: Tab, sub?: string) => void }) {
  const { settings, L } = useSettings();
  const status = getStatus(settings);
  const week = status ? Math.min(40, Math.max(4, status.week + status.day / 7)) : 4;
  const info = STAGE_INFO[stageForWeek(Math.floor(week))];
  const { doneCount, garden } = useGarden();
  const treatWaiting = !garden.treat;

  return (
    <button
      type="button"
      onClick={() => navigate('tools', 'garden')}
      className="card-sunny group flex w-full items-center gap-3.5 p-3.5 text-left transition hover:shadow-lift active:scale-[0.99]"
    >
      <span className="grid h-[4.5rem] w-16 shrink-0 place-items-center rounded-[20px] bg-card/80 p-1 shadow-[var(--shadow-pill)]">
        <GrowingSunflower week={week} variant="golden" showSun={false} className="h-full w-full" title={L(info.name)} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="eyebrow block">{L({ en: 'My sunflower', af: 'My sonneblom' })}</span>
        <span className="block font-display text-base leading-tight font-extrabold text-ink">
          {info.emoji} {L(info.name)}
        </span>
        <span className="mt-0.5 block text-xs text-muted tabular">
          {doneCount >= TASKS_PER_DAY
            ? L({ en: 'All cared for today ✨', af: 'Alles versorg vandag ✨' })
            : L({ en: `${doneCount} / ${TASKS_PER_DAY} care tasks today`, af: `${doneCount} / ${TASKS_PER_DAY} sorgtake vandag` })}
        </span>
      </span>
      {treatWaiting ? (
        <span className="garden-envelope inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-card px-2.5 py-1.5 text-xs font-extrabold text-ink shadow-[var(--shadow-pill)]">
          <span aria-hidden="true">💌</span>
          <span className="sr-only">{L({ en: 'A little treat is waiting', af: "'n Klein verrassing wag" })}</span>
        </span>
      ) : (
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card text-gold-bright shadow-[var(--shadow-pill)] transition group-hover:translate-x-0.5">
          <ChevronRight className="size-5" aria-hidden="true" />
        </span>
      )}
    </button>
  );
}
