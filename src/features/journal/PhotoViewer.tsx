import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Sprout, Trash2, X } from 'lucide-react';
import { put } from '../../db/db';
import { fmtDate } from '../../lib/format';
import { resolveWeekDay } from '../../lib/pregnancy';
import { useSettings } from '../../state/SettingsContext';
import type { L10n, Photo } from '../../types';
import { deletePhotoEverywhere, kindLabel } from './photos';
import { usePhotoUrl } from './usePhotoUrl';

const S = {
  prev: { en: 'Previous photo', af: 'Vorige foto' },
  next: { en: 'Next photo', af: 'Volgende foto' },
  captionPlaceholder: { en: 'Add a caption…', af: 'Voeg ’n onderskrif by…' },
  of: { en: 'of', af: 'van' },
} satisfies Record<string, L10n>;

/** Full-screen photo viewer in a native modal <dialog>. Open while `openId` matches a photo. */
export function PhotoViewer({
  photos,
  openId,
  onChange,
}: {
  photos: Photo[];
  openId: string | null;
  onChange: (id: string | null) => void;
}) {
  const { t } = useSettings();
  const ref = useRef<HTMLDialogElement>(null);
  const index = openId ? photos.findIndex((p) => p.id === openId) : -1;
  const photo = index >= 0 ? photos[index] : undefined;
  const open = !!photo;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (delta: number) => {
    const next = photos[index + delta];
    if (next) onChange(next.id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  };

  return (
    <dialog
      ref={ref}
      onClose={() => onChange(null)}
      onKeyDown={onKeyDown}
      aria-label={photo ? photo.caption || kindLabel(t, photo.kind) : undefined}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-[#181016]/95 p-0 text-white backdrop:bg-[#140c12]/90 backdrop:backdrop-blur-2xl"
    >
      {photo && (
        <ViewerBody
          key={photo.id}
          photo={photo}
          index={index}
          total={photos.length}
          onPrev={index > 0 ? () => go(-1) : undefined}
          onNext={index < photos.length - 1 ? () => go(1) : undefined}
          onClose={() => onChange(null)}
          onDeleted={() => onChange(photos[index + 1]?.id ?? photos[index - 1]?.id ?? null)}
        />
      )}
    </dialog>
  );
}

function ViewerBody({
  photo,
  index,
  total,
  onPrev,
  onNext,
  onClose,
  onDeleted,
}: {
  photo: Photo;
  index: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const { t, L, settings, locale } = useSettings();
  const week = resolveWeekDay(settings, photo.createdAt, photo.week)?.week ?? null;
  const url = usePhotoUrl(photo);
  const [caption, setCaption] = useState(photo.caption ?? '');

  // Latest values for the save-on-leave cleanup.
  const latest = useRef({ photo, caption, deleted: false });
  latest.current.photo = photo;
  latest.current.caption = caption;

  const saveCaption = async () => {
    const { photo: p, caption: c, deleted } = latest.current;
    if (deleted) return;
    const next = c.trim();
    if (next === (p.caption ?? '')) return;
    const record: Photo = { ...p };
    if (next) record.caption = next;
    else delete record.caption;
    await put('photos', record);
  };

  // Persist an edited caption when navigating away or closing (blur may not fire).
  useEffect(
    () => () => {
      void saveCaption();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const del = async () => {
    if (!confirm(t.common.confirmDelete)) return;
    latest.current.deleted = true;
    await deletePhotoEverywhere(photo);
    onDeleted();
  };

  // Horizontal swipe between photos.
  const startX = useRef<number | null>(null);
  const onPointerDown = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (dx > 50) onPrev?.();
    if (dx < -50) onNext?.();
  };

  const navBtn =
    'absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition active:scale-90 disabled:opacity-0';
  const topBtn = 'grid size-12 shrink-0 place-items-center rounded-2xl text-white transition hover:bg-white/10 active:scale-95';

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-2 px-2 pt-[max(0.5rem,var(--safe-top))] pb-1">
        <button type="button" onClick={onClose} aria-label={t.common.close} title={t.common.close} className={topBtn}>
          <X aria-hidden="true" className="size-6" />
        </button>
        <p className="min-w-0 flex-1 text-center text-sm font-bold text-white/80 tabular" aria-live="polite">
          {index + 1} {L(S.of)} {total}
        </p>
        <button type="button" onClick={del} aria-label={t.common.delete} title={t.common.delete} className={`${topBtn} text-[#f29a84]`}>
          <Trash2 aria-hidden="true" className="size-6" />
        </button>
      </header>

      <div className="relative min-h-0 flex-1 touch-pan-y select-none" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        {url && (
          <img
            src={url}
            alt={photo.caption || kindLabel(t, photo.kind)}
            draggable={false}
            className="absolute inset-0 size-full object-contain"
          />
        )}
        <button type="button" onClick={onPrev} disabled={!onPrev} aria-label={L(S.prev)} className={`${navBtn} left-2`}>
          <ChevronLeft aria-hidden="true" className="size-6" />
        </button>
        <button type="button" onClick={onNext} disabled={!onNext} aria-label={L(S.next)} className={`${navBtn} right-2`}>
          <ChevronRight aria-hidden="true" className="size-6" />
        </button>
      </div>

      <footer className="space-y-3 px-4 pt-3 pb-[max(1rem,var(--safe-bottom))]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80">
          <span className="rounded-full bg-[#ff4d79] px-3 py-0.5 text-xs font-bold text-white">{kindLabel(t, photo.kind)}</span>
          <span className="inline-flex items-center gap-1 font-semibold">
            <Sprout aria-hidden="true" className="size-4" />
            {week != null ? t.common.weekN(week) : t.journal.noDates}
          </span>
          <span className="tabular">{fmtDate(photo.createdAt, locale, { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
        <label className="block">
          <span className="sr-only">{t.journal.caption}</span>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            onBlur={saveCaption}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            enterKeyHint="done"
            placeholder={L(S.captionPlaceholder)}
            className="min-h-12 w-full rounded-full border border-white/15 bg-white/10 px-4 text-white placeholder:text-white/55 focus:border-[#ff6b90] focus:outline-none"
          />
        </label>
      </footer>
    </div>
  );
}
