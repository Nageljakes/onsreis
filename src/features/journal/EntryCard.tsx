import { BotanicalSprig } from '../../components/art/GrowingSunflower';
import { Badge } from '../../components/ui';
import { fmtDate } from '../../lib/format';
import { resolveWeekDay } from '../../lib/pregnancy';
import { useSettings } from '../../state/SettingsContext';
import type { JournalEntry, Photo } from '../../types';
import { kindLabel } from './photos';
import { PhotoThumb } from './PhotoPicker';

const MAX_THUMBS = 4;

export function EntryCard({ entry, photos, onOpen }: { entry: JournalEntry; photos: Photo[]; onOpen: () => void }) {
  const { t, settings, locale } = useSettings();
  const wd = resolveWeekDay(settings, entry.createdAt, entry.week, entry.day);
  const tag = wd ? (wd.day != null ? t.common.weekDay(wd.week, wd.day) : t.common.weekN(wd.week)) : t.journal.noDates;
  const shown = photos.slice(0, MAX_THUMBS);
  const extra = photos.length - shown.length;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="card linen relative block w-full overflow-hidden p-4 text-left transition active:scale-[0.99]"
    >
      <BotanicalSprig className="pointer-events-none absolute -top-1 -right-3 w-28 rotate-[-6deg] text-sage opacity-50" />

      <span className="relative flex flex-wrap items-center gap-x-2 gap-y-1 pr-20">
        <Badge tone={wd ? 'sage' : 'muted'}>{tag}</Badge>
        <span className="text-xs font-semibold text-muted tabular">
          {fmtDate(entry.createdAt, locale, { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
      </span>

      {entry.title && <span className="relative mt-2 block font-display text-xl leading-snug font-semibold text-ink">{entry.title}</span>}
      {entry.prompt && entry.prompt !== entry.title && (
        <span className="relative mt-1 block font-display text-sm text-muted italic">{entry.prompt}</span>
      )}
      {entry.body && <span className="relative mt-2 line-clamp-4 whitespace-pre-line text-ink">{entry.body}</span>}

      {shown.length > 0 && (
        <span className="relative mt-3 flex gap-2">
          {shown.map((p) => (
            <PhotoThumb key={p.id} photo={p} alt={kindLabel(t, p.kind)} className="size-16 shrink-0 rounded-xl border border-line" />
          ))}
          {extra > 0 && (
            <span className="grid size-16 shrink-0 place-items-center rounded-xl border border-line bg-card-2 text-sm font-bold text-muted">
              +{extra}
            </span>
          )}
        </span>
      )}
    </button>
  );
}
