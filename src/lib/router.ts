import { useCallback, useEffect, useState } from 'react';

export type Tab = 'today' | 'learn' | 'journal' | 'tools' | 'care' | 'settings';
const TABS: Tab[] = ['today', 'learn', 'journal', 'tools', 'care', 'settings'];

function parse(hash: string): { tab: Tab; sub?: string } {
  const [, tab, sub] = hash.replace(/^#/, '').split('/');
  return { tab: (TABS as string[]).includes(tab) ? (tab as Tab) : 'today', sub: sub || undefined };
}

/** Hash routing — safe on GitHub Pages (no server rewrites needed). */
export function useHashRoute() {
  const [route, setRoute] = useState(() => parse(location.hash));

  useEffect(() => {
    const on = () => {
      setRoute(parse(location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const navigate = useCallback((tab: Tab, sub?: string) => {
    location.hash = sub ? `/${tab}/${sub}` : `/${tab}`;
  }, []);

  return { ...route, navigate };
}
