import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { getOne, put, subscribe } from '../db/db';
import { en, type Dict } from '../i18n/en';
import { af } from '../i18n/af';
import type { L10n, Lang, Settings, ThemePref } from '../types';

export const DEFAULT_SETTINGS: Settings = {
  id: 'settings',
  name: 'Claudia',
  datingMethod: 'lmp',
  lang: 'en',
  theme: 'system',
  onboarded: false,
  waterGoal: 8,
};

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

const COLOR_SCHEME_KEY = 'sunbloom-color-scheme';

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
    if (theme === 'system') m.content = isDarkMeta ? '#1E1B18' : '#FFFDF7';
    else m.content = theme === 'dark' ? '#1E1B18' : '#FFFDF7';
  });
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const current = useRef(settings);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      const s = await getOne('settings', 'settings');
      if (!alive) return;
      const next = s ? { ...DEFAULT_SETTINGS, ...s } : DEFAULT_SETTINGS;
      current.current = next;
      setSettings(next);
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
    const next = { ...current.current, ...patch };
    current.current = next;
    setSettings(next);
    await put('settings', next);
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
