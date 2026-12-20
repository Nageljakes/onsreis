import { useState, type ChangeEvent } from 'react';
import { Camera, LoaderCircle } from 'lucide-react';
import { Segmented, cx } from '../../components/ui';
import { useSettings } from '../../state/SettingsContext';
import type { Photo } from '../../types';
import { kindLabel, PHOTO_KINDS, type PhotoKind } from './photos';
import { usePhotoUrl } from './usePhotoUrl';

/** Square-ish thumbnail for a stored photo (object URL managed by `usePhotoUrl`). */
export function PhotoThumb({ photo, alt, className }: { photo: Photo; alt: string; className?: string }) {
  const url = usePhotoUrl(photo);
  return (
    <span className={cx('block overflow-hidden bg-card-2', className)}>
      {url && <img src={url} alt={alt} decoding="async" draggable={false} className="size-full object-cover" />}
    </span>
  );
}

/**
 * Photo kind selector + a styled label wrapping a visually hidden file input.
 * On iOS the input offers "Take Photo" and "Photo Library".
 */
export function PhotoPicker({
  kind,
  onKind,
  onPick,
}: {
  kind: PhotoKind;
  onKind: (k: PhotoKind) => void;
  onPick: (file: File) => Promise<void>;
}) {
  const { t } = useSettings();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const onChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    // Reset so picking the same image again still fires change.
    e.target.value = '';
    if (!files.length) return;
    setBusy(true);
    setError(false);
    try {
      for (const file of files) await onPick(file);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div>
        <span aria-hidden="true" className="label">
          {t.journal.photoKind}
        </span>
        <Segmented
          label={t.journal.photoKind}
          value={kind}
          onChange={onKind}
          options={PHOTO_KINDS.map((k) => ({ value: k, label: kindLabel(t, k) }))}
        />
      </div>
      <label
        className={cx(
          'flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gold bg-gold-soft px-4 py-2 text-center font-bold text-ink transition select-none active:scale-[0.98] has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-gold has-[input:focus-visible]:ring-offset-2',
          busy && 'pointer-events-none opacity-70',
        )}
      >
        {busy ? <LoaderCircle aria-hidden="true" className="size-5 shrink-0 animate-spin" /> : <Camera aria-hidden="true" className="size-5 shrink-0" />}
        <span>{busy ? t.journal.compressing : t.journal.takeOrChoose}</span>
        <input type="file" accept="image/*" multiple className="sr-only" disabled={busy} onChange={onChange} />
      </label>
      <p aria-live="polite" className="sr-only">
        {busy ? t.journal.compressing : ''}
      </p>
      {error && (
        <p role="alert" className="rounded-xl bg-danger-soft px-3 py-2 text-sm font-semibold text-danger">
          {t.journal.photoError}
        </p>
      )}
    </div>
  );
}
