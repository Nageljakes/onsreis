import { useEffect, useRef, useState } from 'react';
import { CalendarHeart, Save, Sprout, Trash2, X } from 'lucide-react';
import { Badge, Button, Chip, Sheet } from '../../components/ui';
import { JOURNAL_PROMPTS } from '../../data/content';
import { put, remove, uid } from '../../db/db';
import { fmtDate } from '../../lib/format';
import { resolveWeekDay, weekDayAt } from '../../lib/pregnancy';
import { useSettings } from '../../state/SettingsContext';
import type { JournalEntry, Photo } from '../../types';
import { deletePhotoEverywhere, deletePhotos, kindLabel, savePhotoFromFile, type PhotoKind } from './photos';
import { PhotoPicker, PhotoThumb } from './PhotoPicker';

/**
 * Create / edit a journal entry inside a bottom Sheet.
 * Mount with a fresh `key` per open so state initialises from the entry.
 */
export function EntryEditor({
  entry,
  photosById,
  onDone,
}: {
  /** Undefined = new entry. */
  entry?: JournalEntry;
  photosById: Map<string, Photo>;
  onDone: () => void;
}) {
  const { t, L, settings, locale } = useSettings();
  const isNew = !entry;

  // Identity is fixed at creation time; week/day resolves against current Settings.
  const [meta] = useState(() => {
    if (entry) {
      const wd = resolveWeekDay(settings, entry.createdAt, entry.week, entry.day);
      return { id: entry.id, createdAt: entry.createdAt, week: wd?.week ?? entry.week, day: wd?.day ?? entry.day };
    }
    const now = new Date();
    const wd = weekDayAt(settings, now);
    return { id: uid(), createdAt: now.toISOString(), week: wd?.week ?? null, day: wd?.day ?? null };
  });

  const [title, setTitle] = useState(entry?.title ?? '');
  const [body, setBody] = useState(entry?.body ?? '');
  const [prompt, setPrompt] = useState(entry?.prompt ?? '');
  const [photoIds, setPhotoIds] = useState<string[]>(entry?.photoIds ?? []);
  const [kind, setKind] = useState<PhotoKind>('bump');
  const [saving, setSaving] = useState(false);

  /** Photos attached during this editing session (orphans if the user cancels). */
  const added = useRef<string[]>([]);
  /** Set once the editor has been saved, deleted or cancelled. */
  const finished = useRef(false);

  // If the editor unmounts without an explicit save (e.g. navigation), clean up orphans.
  useEffect(
    () => () => {
      if (!finished.current && added.current.length) {
        void deletePhotos(added.current);
        added.current = [];
      }
    },
    [],
  );

  const canSave = !!(title.trim() || body.trim() || photoIds.length);

  const choosePrompt = (p: string) => {
    if (prompt === p) {
      setPrompt('');
      if (title === p) setTitle('');
      return;
    }
    if (!title.trim() || title === prompt) setTitle(p);
    setPrompt(p);
  };

  const addPhoto = async (file: File) => {
    const photo = await savePhotoFromFile(file, kind, settings, meta.id);
    if (finished.current) {
      // The sheet was closed while the photo was being prepared.
      await deletePhotos([photo.id]);
      return;
    }
    added.current.push(photo.id);
    setPhotoIds((ids) => [...ids, photo.id]);
  };

  const removePhoto = async (id: string) => {
    setPhotoIds((ids) => ids.filter((x) => x !== id));
    added.current = added.current.filter((x) => x !== id);
    await deletePhotoEverywhere({ id, entryId: meta.id });
  };

  const cancel = () => {
    if (finished.current) return;
    finished.current = true;
    if (added.current.length) void deletePhotos(added.current);
    added.current = [];
    onDone();
  };

  const save = async () => {
    if (!canSave || saving) return;
    setSaving(true);
    const record: JournalEntry = {
      id: meta.id,
      createdAt: meta.createdAt,
      week: meta.week,
      day: meta.day,
      body: body.trim(),
      photoIds,
      ...(title.trim() ? { title: title.trim() } : {}),
      ...(prompt ? { prompt } : {}),
    };
    finished.current = true;
    await put('journal', record);
    onDone();
  };

  const del = async () => {
    if (!entry || !confirm(t.common.confirmDelete)) return;
    finished.current = true;
    await deletePhotos([...new Set([...photoIds, ...entry.photoIds])]);
    await remove('journal', entry.id);
    onDone();
  };

  const tag = meta.week != null && meta.day != null ? t.common.weekDay(meta.week, meta.day) : t.journal.noDates;
  const photos = photoIds.map((id) => photosById.get(id)).filter((p): p is Photo => !!p);

  return (
    <Sheet
      open
      onClose={cancel}
      title={isNew ? t.journal.newEntry : t.journal.editEntry}
      footer={
        <>
          {!isNew && (
            <Button variant="danger" onClick={del} className="px-4">
              <Trash2 aria-hidden="true" />
              {t.common.delete}
            </Button>
          )}
          <Button onClick={save} disabled={!canSave || saving} className="flex-1">
            <Save aria-hidden="true" />
            {t.common.save}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={meta.week != null ? 'sage' : 'muted'}>
            <Sprout aria-hidden="true" className="size-3.5" />
            {tag}
          </Badge>
          <span className="inline-flex items-center gap-1 text-sm text-muted">
            <CalendarHeart aria-hidden="true" className="size-4" />
            {fmtDate(meta.createdAt, locale, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>

        <div>
          <p className="label">{t.journal.prompts}</p>
          <div className="-mx-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {JOURNAL_PROMPTS.map((p) => {
              const text = L(p);
              return (
                <Chip key={p.en} active={prompt === text} onClick={() => choosePrompt(text)}>
                  {text}
                </Chip>
              );
            })}
          </div>
          {prompt && <p className="mt-2 border-l-2 border-gold pl-3 font-display text-muted italic">{prompt}</p>}
        </div>

        <label className="block">
          <span className="label">{t.journal.titleLabel}</span>
          <input
            className="field font-display text-lg"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            enterKeyHint="next"
            autoCapitalize="sentences"
          />
        </label>

        <label className="block">
          <span className="label">{t.journal.bodyLabel}</span>
          <textarea
            className="field min-h-[12rem]"
            rows={8}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={t.journal.bodyPlaceholder}
            autoCapitalize="sentences"
          />
        </label>

        <section aria-label={t.journal.addPhoto} className="space-y-3">
          <p className="label mb-0">
            {t.journal.addPhoto}
            {photos.length > 0 && <span className="font-semibold"> · {t.journal.photos(photos.length)}</span>}
          </p>
          {photos.length > 0 && (
            <ul className="grid grid-cols-3 gap-2">
              {photos.map((p) => (
                <li key={p.id} className="relative">
                  <PhotoThumb photo={p} alt={kindLabel(t, p.kind)} className="aspect-square rounded-xl" />
                  <span className="pointer-events-none absolute bottom-1.5 left-1.5 rounded-full bg-black/55 px-2 py-0.5 text-[0.6875rem] font-bold text-white">
                    {kindLabel(t, p.kind)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePhoto(p.id)}
                    aria-label={t.journal.removePhoto}
                    title={t.journal.removePhoto}
                    className="absolute top-0 right-0 grid size-12 place-items-center"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-black/60 text-white shadow-soft transition active:scale-90">
                      <X aria-hidden="true" className="size-4" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <PhotoPicker kind={kind} onKind={setKind} onPick={addPhoto} />
        </section>
      </div>
    </Sheet>
  );
}
