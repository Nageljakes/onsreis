import { useMemo, useState } from 'react';
import { ImagePlus } from 'lucide-react';
import { CardTitle, EmptyState } from '../../components/ui';
import { useCollection } from '../../db/hooks';
import { fmtDate } from '../../lib/format';
import { resolveWeekDay } from '../../lib/pregnancy';
import { useSettings } from '../../state/SettingsContext';
import type { Photo } from '../../types';
import { byCreatedAsc, kindLabel, savePhotoFromFile, type PhotoKind } from './photos';
import { PhotoPicker, PhotoThumb } from './PhotoPicker';
import { PhotoViewer } from './PhotoViewer';

interface Group {
  week: number | null;
  photos: Photo[];
}

/** Bump & sonar gallery: oldest → newest, grouped by pregnancy week. */
export function Gallery() {
  const { t, settings, locale } = useSettings();
  const { items, loading } = useCollection('photos', byCreatedAsc);
  const [kind, setKind] = useState<PhotoKind>('bump');
  const [openId, setOpenId] = useState<string | null>(null);

  const groups = useMemo<Group[]>(() => {
    const map = new Map<number | null, Photo[]>();
    for (const p of items) {
      const w = resolveWeekDay(settings, p.createdAt, p.week)?.week ?? null;
      const list = map.get(w);
      if (list) list.push(p);
      else map.set(w, [p]);
    }
    // Weeks ascending; undated photos last. Within a week, items are already oldest first.
    return [...map.entries()]
      .sort(([a], [b]) => (a == null ? 1 : b == null ? -1 : a - b))
      .map(([week, photos]) => ({ week, photos }));
  }, [items, settings]);

  const ordered = useMemo(() => groups.flatMap((g) => g.photos), [groups]);

  const addPhoto = async (file: File) => {
    await savePhotoFromFile(file, kind, settings);
  };

  return (
    <div className="space-y-5">
      <section className="card linen p-4">
        <CardTitle icon={<ImagePlus />}>{t.journal.addPhoto}</CardTitle>
        <PhotoPicker kind={kind} onKind={setKind} onPick={addPhoto} />
      </section>

      {!loading && items.length === 0 && (
        <div className="card linen">
          <EmptyState>{t.journal.emptyGallery}</EmptyState>
        </div>
      )}

      {groups.map((g) => (
        <section key={g.week ?? 'none'} aria-labelledby={`wk-${g.week ?? 'none'}`}>
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <h2 id={`wk-${g.week ?? 'none'}`} className="text-lg font-semibold">
              {g.week != null ? t.common.weekN(g.week) : t.journal.noDates}
            </h2>
            <span className="text-xs font-semibold text-muted">{t.journal.photos(g.photos.length)}</span>
          </div>
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {g.photos.map((p) => {
              const label = [kindLabel(t, p.kind), p.caption, fmtDate(p.createdAt, locale)].filter(Boolean).join(' · ');
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(p.id)}
                    aria-label={label}
                    className="relative block aspect-square w-full overflow-hidden rounded-xl border border-line shadow-soft transition active:scale-[0.97]"
                  >
                    <PhotoThumb photo={p} alt="" className="size-full" />
                    <span className="pointer-events-none absolute bottom-1.5 left-1.5 rounded-full bg-black/55 px-2 py-0.5 text-[0.6875rem] font-bold text-white">
                      {kindLabel(t, p.kind)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <PhotoViewer photos={ordered} openId={openId} onChange={setOpenId} />
    </div>
  );
}
