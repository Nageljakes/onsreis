import { getOne, put, remove, uid } from '../../db/db';
import type { Dict } from '../../i18n/en';
import { compressImage } from '../../lib/imageCompress';
import { weekDayAt } from '../../lib/pregnancy';
import type { Photo, Settings } from '../../types';

export type PhotoKind = Photo['kind'];

export const PHOTO_KINDS: PhotoKind[] = ['bump', 'sonar', 'other'];

export function kindLabel(t: Dict, kind: PhotoKind): string {
  if (kind === 'bump') return t.journal.kindBump;
  if (kind === 'sonar') return t.journal.kindSonar;
  return t.journal.kindOther;
}

export const byCreatedAsc = (a: { createdAt: string }, b: { createdAt: string }) => a.createdAt.localeCompare(b.createdAt);

/** Compress a picked image and store it as a Photo record. */
export async function savePhotoFromFile(
  file: File,
  kind: PhotoKind,
  settings: Settings,
  entryId?: string,
): Promise<Photo> {
  const { blob, width, height } = await compressImage(file);
  const now = new Date();
  const photo: Photo = {
    id: uid(),
    createdAt: now.toISOString(),
    blob,
    width,
    height,
    kind,
    week: weekDayAt(settings, now)?.week ?? null,
    ...(entryId ? { entryId } : {}),
  };
  await put('photos', photo);
  return photo;
}

export async function deletePhotos(ids: string[]): Promise<void> {
  await Promise.all(ids.map((id) => remove('photos', id)));
}

/** Delete a photo and unlink it from its journal entry (if it belongs to one). */
export async function deletePhotoEverywhere(photo: Pick<Photo, 'id' | 'entryId'>): Promise<void> {
  await remove('photos', photo.id);
  if (!photo.entryId) return;
  const entry = await getOne('journal', photo.entryId);
  if (entry && entry.photoIds.includes(photo.id)) {
    await put('journal', { ...entry, photoIds: entry.photoIds.filter((x) => x !== photo.id) });
  }
}
