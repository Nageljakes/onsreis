import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  Appointment,
  Checklist,
  Contact,
  Contraction,
  DailyLog,
  JournalEntry,
  KickSession,
  MilestoneState,
  Photo,
  Question,
  Settings,
  VitalsEntry,
} from '../types';

interface SunbloomStores {
  settings: { key: string; value: Settings };
  daily: { key: string; value: DailyLog };
  vitals: { key: string; value: VitalsEntry };
  kicks: { key: string; value: KickSession };
  contractions: { key: string; value: Contraction };
  journal: { key: string; value: JournalEntry };
  photos: { key: string; value: Photo };
  appointments: { key: string; value: Appointment };
  questions: { key: string; value: Question };
  checklists: { key: string; value: Checklist };
  milestones: { key: string; value: MilestoneState };
  contacts: { key: string; value: Contact };
}

export interface SunbloomDB extends DBSchema, SunbloomStores {}

export type StoreName = keyof SunbloomStores;
export type StoreValue<S extends StoreName> = SunbloomStores[S]['value'];

export const STORES: StoreName[] = [
  'settings',
  'daily',
  'vitals',
  'kicks',
  'contractions',
  'journal',
  'photos',
  'appointments',
  'questions',
  'checklists',
  'milestones',
  'contacts',
];

const KEY_PATH: Record<StoreName, string> = {
  settings: 'id',
  daily: 'date',
  vitals: 'id',
  kicks: 'id',
  contractions: 'id',
  journal: 'id',
  photos: 'id',
  appointments: 'id',
  questions: 'id',
  checklists: 'id',
  milestones: 'id',
  contacts: 'id',
};

let dbPromise: Promise<IDBPDatabase<SunbloomDB>> | null = null;

export function getDB(): Promise<IDBPDatabase<SunbloomDB>> {
  if (!dbPromise) {
    dbPromise = openDB<SunbloomDB>('sunbloom', 1, {
      upgrade(db) {
        for (const name of STORES) {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: KEY_PATH[name] });
          }
        }
      },
    });
    // Ask Safari not to evict our data under storage pressure.
    navigator.storage?.persist?.().catch(() => undefined);
  }
  return dbPromise;
}

/* ---------------- change notifications ---------------- */

type Listener = () => void;
const listeners = new Map<StoreName, Set<Listener>>();

export function subscribe(store: StoreName, fn: Listener): () => void {
  let set = listeners.get(store);
  if (!set) listeners.set(store, (set = new Set()));
  set.add(fn);
  return () => set!.delete(fn);
}

export function notify(store: StoreName) {
  listeners.get(store)?.forEach((fn) => fn());
}

/* ---------------- generic CRUD ---------------- */

export async function getAll<S extends StoreName>(store: S): Promise<StoreValue<S>[]> {
  const db = await getDB();
  return (await db.getAll(store)) as StoreValue<S>[];
}

export async function getOne<S extends StoreName>(store: S, key: string): Promise<StoreValue<S> | undefined> {
  const db = await getDB();
  return (await db.get(store, key)) as StoreValue<S> | undefined;
}

export async function put<S extends StoreName>(store: S, value: StoreValue<S>): Promise<void> {
  const db = await getDB();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await db.put(store, value as any);
  notify(store);
}

export async function putMany<S extends StoreName>(store: S, values: StoreValue<S>[]): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(store, 'readwrite');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await Promise.all([...values.map((v) => tx.store.put(v as any)), tx.done]);
  notify(store);
}

export async function remove<S extends StoreName>(store: S, key: string): Promise<void> {
  const db = await getDB();
  await db.delete(store, key);
  notify(store);
}

export async function clearStore(store: StoreName): Promise<void> {
  const db = await getDB();
  await db.clear(store);
  notify(store);
}

export function uid(): string {
  return crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
