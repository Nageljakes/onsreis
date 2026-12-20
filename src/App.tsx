import { BookOpen, HeartPulse, MapPin, NotebookPen, Settings as SettingsIcon, Sun } from 'lucide-react';
import { useSettings } from './state/SettingsContext';
import { useHashRoute, type Tab } from './lib/router';
import { cx } from './components/ui';
import { SunflowerMark } from './components/art/GrowingSunflower';
import { Onboarding } from './features/onboarding/Onboarding';
import { Today } from './features/today/Today';
import { Learn } from './features/learn/Learn';
import { Journal } from './features/journal/Journal';
import { Tools } from './features/tools/Tools';
import { Care } from './features/care/Care';
import { SettingsPage } from './features/settings/Settings';
import { PrintSummary } from './features/settings/PrintSummary';
import type { Lang } from './types';

export default function App() {
  const { ready, settings, t } = useSettings();
  const route = useHashRoute();

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center">
        <SunflowerMark className="size-20 animate-breathe" />
      </div>
    );
  }

  if (!settings.onboarded) return <Onboarding />;

  const tabs: { id: Exclude<Tab, 'settings'>; label: string; icon: typeof Sun }[] = [
    { id: 'today', label: t.tabs.today, icon: Sun },
    { id: 'learn', label: t.tabs.learn, icon: BookOpen },
    { id: 'journal', label: t.tabs.journal, icon: NotebookPen },
    { id: 'tools', label: t.tabs.tools, icon: HeartPulse },
    { id: 'care', label: t.tabs.careShort, icon: MapPin },
  ];

  return (
    <>
      <div className="no-print mx-auto flex min-h-dvh w-full max-w-2xl flex-col">
        <Header onSettings={() => route.navigate('settings')} />
        <main
          className="flex-1 px-4 pt-2"
          style={{
            paddingBottom: 'calc(var(--tabbar-h) + var(--safe-bottom) + 1.5rem)',
            paddingLeft: 'max(1rem, var(--safe-left))',
            paddingRight: 'max(1rem, var(--safe-right))',
          }}
        >
          <div key={route.tab} className="animate-rise">
            {route.tab === 'today' && <Today navigate={route.navigate} />}
            {route.tab === 'learn' && <Learn sub={route.sub} navigate={route.navigate} />}
            {route.tab === 'journal' && <Journal sub={route.sub} navigate={route.navigate} />}
            {route.tab === 'tools' && <Tools sub={route.sub} navigate={route.navigate} />}
            {route.tab === 'care' && <Care />}
            {route.tab === 'settings' && <SettingsPage navigate={route.navigate} />}
          </div>
        </main>
        <nav
          aria-label="Main"
          className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line"
          style={{ paddingBottom: 'var(--safe-bottom)', paddingLeft: 'var(--safe-left)', paddingRight: 'var(--safe-right)' }}
        >
          <ul className="mx-auto grid h-[var(--tabbar-h)] max-w-2xl grid-cols-5">
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = route.tab === id;
              return (
                <li key={id} className="flex">
                  <a
                    href={`#/${id}`}
                    aria-current={active ? 'page' : undefined}
                    className={cx(
                      'group flex flex-1 flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-bold transition',
                      active ? 'text-ink' : 'text-muted',
                    )}
                  >
                    <span
                      className={cx(
                        'grid h-8 w-14 place-items-center rounded-full transition duration-200',
                        active ? 'bg-gold-soft text-gold' : 'group-active:scale-90',
                      )}
                    >
                      <Icon className="size-[22px]" strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
                    </span>
                    <span className="max-w-full truncate px-1">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <PrintSummary />
    </>
  );
}

function Header({ onSettings }: { onSettings: () => void }) {
  const { t, lang, update } = useSettings();
  return (
    <header
      className="glass sticky top-0 z-30 flex items-center gap-2 border-b border-line/60 px-4 pb-2"
      style={{
        paddingTop: 'calc(var(--safe-top) + 0.5rem)',
        paddingLeft: 'max(1rem, var(--safe-left))',
        paddingRight: 'max(1rem, var(--safe-right))',
      }}
    >
      <a href="#/today" className="flex min-w-0 flex-1 items-center gap-2" aria-label={t.appName}>
        <SunflowerMark className="size-9 shrink-0" />
        <span className="min-w-0">
          <span className="block font-display text-lg leading-tight font-semibold">{t.appName}</span>
          <span className="block truncate text-xs text-muted">{t.appTagline}</span>
        </span>
      </a>
      <LangToggle lang={lang} onChange={(l) => update({ lang: l })} label={t.common.language} />
      <button
        type="button"
        onClick={onSettings}
        aria-label={t.common.settings}
        title={t.common.settings}
        className="grid size-12 shrink-0 place-items-center rounded-2xl text-ink transition hover:bg-card-2 active:scale-95"
      >
        <SettingsIcon className="size-[22px]" aria-hidden="true" />
      </button>
    </header>
  );
}

function LangToggle({ lang, onChange, label }: { lang: Lang; onChange: (l: Lang) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex h-10 shrink-0 items-center rounded-full border border-line bg-card-2 p-0.5 text-xs font-extrabold">
      {(['en', 'af'] as const).map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={lang === l}
          onClick={() => onChange(l)}
          className={cx('h-full min-w-11 rounded-full px-2.5 transition', lang === l ? 'bg-gold-bright text-on-gold' : 'text-muted')}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
