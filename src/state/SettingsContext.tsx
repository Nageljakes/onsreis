import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { getOne, put, subscribe } from '../db/db';
import { en, type Dict } from '../i18n/en';
import { af } from '../i18n/af';
import { syncPregnancyDates } from '../lib/pregnancy';
import type { DatingMethod, L10n, Lang, Settings, ThemePref } from '../types';

export const DEFAULT_SETTINGS: Settings = {
  id: 'settings',
  name: 'Claudia',
  datingMethod: 'lmp',
  lang: 'en',
  theme: 'system',
  onboarded: true,
  waterGoal: 8,
};

export const SETTINGS_STORAGE_KEY = 'sunbloom-settings-v1';
const COLOR_SCHEME_KEY = 'sunbloom-color-scheme';

export function normalizeSettings(raw?: Partial<Settings> | null): Settings {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  const rawMethod: DatingMethod = raw.datingMethod === 'edd' ? 'edd' : 'lmp';
  const synced = syncPregnancyDates(rawMethod, raw.lmp, raw.edd);
  return {
    ...DEFAULT_SETTINGS,
    ...raw,
    id: 'settings',
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : DEFAULT_SETTINGS.name,
    datingMethod: synced.datingMethod,
    lmp: synced.lmp,
    edd: synced.edd,
    lang: raw.lang === 'af' ? 'af' : 'en',
    theme: raw.theme === 'light' || raw.theme === 'dark' ? raw.theme : 'system',
    onboarded: raw.onboarded ?? true,
    waterGoal: typeof raw.waterGoal === 'number' && Number.isFinite(raw.waterGoal) ? raw.waterGoal : DEFAULT_SETTINGS.waterGoal,
    updatedAt: typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) ? raw.updatedAt : undefined,
  };
}

function pickPreferredSettings(fromDb: Settings | undefined, cached: Settings | null): Settings | null {
  const dbNorm = fromDb ? normalizeSettings(fromDb) : null;
  if (!dbNorm && !cached) return null;
  if (dbNorm && !cached) return dbNorm;
  if (!dbNorm && cached) return cached;
  const dbTs = dbNorm!.updatedAt ?? 0;
  const cacheTs = cached!.updatedAt ?? 0;
  if (cacheTs > dbTs) return cached!;
  if (dbTs > cacheTs) return dbNorm!;
  // Legacy records written before updatedAt existed: prefer an explicit EDD over an LMP default.
  if (cached!.datingMethod === 'edd' && dbNorm!.datingMethod !== 'edd') return cached!;
  return dbNorm!;
}

export function readCachedSettings(): Settings | null {
  try {
    const text = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!text) return null;
    return normalizeSettings(JSON.parse(text) as Partial<Settings>);
  } catch {
    return null;
  }
}

export function writeCachedSettings(s: Settings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* storage blocked (e.g. strict WebView) */
  }
}

export function clearCachedSettings(): void {
  try {
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

interface Ctx {
  settings: Settings;
  ready: boolean;
  update: (patch: Partial<Settings>) => Promise<void>;
  t: Dict;
  lang: Lang;
  /** Pick the current-language string from a bilingual value. */
  L: (v: L10n) => string;
  /** Locale for Intl formatting. */
  locale: string;
}

const SettingsContext = createContext<Ctx | null>(null);

function applyTheme(theme: ThemePref) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const value = theme === 'system' ? 'light dark' : theme;
  if (meta) meta.content = value;
  try {
    if (theme === 'system') localStorage.removeItem(COLOR_SCHEME_KEY);
    else localStorage.setItem(COLOR_SCHEME_KEY, theme);
  } catch {
    /* storage blocked — theme still applied for this session */
  }
  // Keep the iOS status bar / theme-color in step with a pinned theme.
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    const isDarkMeta = m.media.includes('dark');
    if (theme === 'system') m.content = isDarkMeta ? '#161316' : '#FFF5F8';
    else m.content = theme === 'dark' ? '#161316' : '#FFF5F8';
  });
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [initial] = useState<Settings | null>(() => readCachedSettings());
  const [settings, setSettings] = useState<Settings>(initial ?? DEFAULT_SETTINGS);
  const [ready, setReady] = useState<boolean>(initial !== null);
  const current = useRef(settings);
  const mutationSeq = useRef(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      const seq = mutationSeq.current;
      const cached = readCachedSettings();
      let fromDb: Settings | undefined;
      try {
        fromDb = await getOne('settings', 'settings');
      } catch {
        /* IndexedDB unavailable or blocked — fall back to localStorage / defaults */
      }
      if (!alive || seq !== mutationSeq.current) return;
      const resolved = pickPreferredSettings(fromDb, cached);
      if (resolved === null) {
        current.current = DEFAULT_SETTINGS;
        setSettings(DEFAULT_SETTINGS);
        setReady(true);
        return;
      }
      if ((resolved.updatedAt ?? 0) < (current.current.updatedAt ?? 0)) return;
      writeCachedSettings(resolved);
      const dbOutOfSync =
        !fromDb ||
        fromDb.lmp !== resolved.lmp ||
        fromDb.edd !== resolved.edd ||
        fromDb.datingMethod !== resolved.datingMethod ||
        (fromDb.updatedAt ?? 0) < (resolved.updatedAt ?? 0);
      if (dbOutOfSync) {
        put('settings', resolved).catch(() => undefined);
      }
      current.current = resolved;
      setSettings(resolved);
      setReady(true);
    };
    load();
    // Re-read whenever the record changes (including a backup restore or wipe).
    const unsub = subscribe('settings', load);
    return () => {
      alive = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (ready) applyTheme(settings.theme);
  }, [settings.theme, ready]);

  useEffect(() => {
    document.documentElement.lang = settings.lang === 'af' ? 'af' : 'en-ZA';
  }, [settings.lang]);

  const update = useCallback(async (patch: Partial<Settings>) => {
    mutationSeq.current += 1;
    const updatedAt = Math.max(Date.now(), (current.current.updatedAt ?? 0) + 1);
    const merged: Partial<Settings> = { ...current.current, ...patch, updatedAt };
    if ('lmp' in patch && !('edd' in patch) && patch.lmp) {
      merged.datingMethod = patch.datingMethod ?? 'lmp';
      merged.edd = undefined;
    } else if ('edd' in patch && !('lmp' in patch) && patch.edd) {
      merged.datingMethod = patch.datingMethod ?? 'edd';
      merged.lmp = undefined;
    }
    const next = normalizeSettings(merged);
    current.current = next;
    writeCachedSettings(next);
    setSettings(next);
    try {
      await put('settings', next);
    } catch {
      /* localStorage mirror already holds the update */
    }
  }, []);

  const value = useMemo<Ctx>(() => {
    const lang = settings.lang;
    return {
      settings,
      ready,
      update,
      lang,
      t: lang === 'af' ? af : en,
      L: (v: L10n) => v[lang] ?? v.en,
      locale: lang === 'af' ? 'af-ZA' : 'en-ZA',
    };
  }, [settings, ready, update]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
