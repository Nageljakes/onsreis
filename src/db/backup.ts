import { STORES, getDB, notify, type StoreName } from './db';
import { clearCachedSettings, normalizeSettings, writeCachedSettings } from '../state/SettingsContext';
import type { Photo, Settings } from '../types';

export const BACKUP_FORMAT = 'sunbloom-backup';
export const BACKUP_VERSION = 1;

type SerializedPhoto = Omit<Photo, 'blob'> & { dataUrl: string };

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  version: number;
  exportedAt: string;
  stores: Partial<Record<StoreName, unknown[]>>;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

/** Serialise the whole database (photos as base64 data URLs) into one JSON-safe object. */
export async function exportBackup(): Promise<BackupFile> {
  const db = await getDB();
  const stores: BackupFile['stores'] = {};
  for (const name of STORES) {
    const rows = await db.getAll(name);
    if (name === 'photos') {
      stores.photos = await Promise.all(
        (rows as Photo[]).map(async ({ blob, ...rest }): Promise<SerializedPhoto> => ({
          ...rest,
          dataUrl: await blobToDataUrl(blob),
        })),
      );
    } else {
      stores[name] = rows;
    }
  }
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), stores };
}

export function backupFileName(d = new Date()): string {
  const iso = d.toISOString().slice(0, 10);
  return `sunbloom-backup-${iso}.json`;
}

/**
 * Share the backup via the iOS share sheet (iCloud Drive, WhatsApp, Mail…) when supported,
 * otherwise download it.
 */
export async function shareOrDownloadBackup(): Promise<'shared' | 'downloaded'> {
  const data = await exportBackup();
  const json = JSON.stringify(data);
  const name = backupFileName();
  const file = new File([json], name, { type: 'application/json' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Sunbloom backup' });
      return 'shared';
    } catch (err) {
      if ((err as DOMException)?.name === 'AbortError') return 'shared';
      // fall through to download
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloaded';
}

export function isBackupFile(x: unknown): x is BackupFile {
  if (!x || typeof x !== 'object') return false;
  const o = x as Record<string, unknown>;
  return o.format === BACKUP_FORMAT && typeof o.version === 'number' && !!o.stores && typeof o.stores === 'object';
}

/** Replace all local data with the contents of a backup file. */
export async function importBackup(text: string): Promise<number> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('invalid-json');
  }
  if (!isBackupFile(parsed)) throw new Error('invalid-format');
  if (parsed.version > BACKUP_VERSION) throw new Error('newer-version');

  // Decode photos before opening the write transaction (IDB transactions auto-close on await of non-IDB work).
  const photos: Photo[] = [];
  for (const p of (parsed.stores.photos ?? []) as SerializedPhoto[]) {
    if (!p?.id || !p.dataUrl) continue;
    const { dataUrl, ...rest } = p;
    photos.push({ ...rest, blob: await dataUrlToBlob(dataUrl) });
  }

  let importedSettings: Settings | undefined;
  const db = await getDB();
  const tx = db.transaction(STORES, 'readwrite');
  let count = 0;
  for (const name of STORES) {
    const store = tx.objectStore(name);
    await store.clear();
    const rows = name === 'photos' ? photos : ((parsed.stores[name] ?? []) as unknown[]);
    for (const row of rows) {
      if (row && typeof row === 'object') {
        if (name === 'settings' && (row as Settings).id === 'settings') {
          importedSettings = normalizeSettings(row as Partial<Settings>);
          await store.put(importedSettings);
        } else {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await store.put(row as any);
        }
        count++;
      }
    }
  }
  await tx.done;
  if (importedSettings) writeCachedSettings(importedSettings);
  else clearCachedSettings();
  STORES.forEach(notify);
  return count;
}

/** Wipe everything (used by "Start fresh" in Settings). */
export async function wipeAll(): Promise<void> {
  clearCachedSettings();
  const db = await getDB();
  const tx = db.transaction(STORES, 'readwrite');
  await Promise.all([...STORES.map((s) => tx.objectStore(s).clear()), tx.done]);
  STORES.forEach(notify);
}
