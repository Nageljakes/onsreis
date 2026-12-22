import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, Check, Download, Info, Minus, Moon, Palette, Plus, Printer, RotateCcw, Sun, SunMoon, Trash2, Upload, User, WifiOff } from 'lucide-react';
import { useSettings } from '../../state/SettingsContext';
import { Button, Card, CardTitle, IconButton, PageHeading, Segmented, cx } from '../../components/ui';
import { importBackup, shareOrDownloadBackup, wipeAll } from '../../db/backup';
import { getStatus, isPlausible, isValidISODate, syncPregnancyDates, todayISO } from '../../lib/pregnancy';
import { fmtDate } from '../../lib/format';
import type { Tab } from '../../lib/router';
import type { DatingMethod, Lang, ThemePref } from '../../types';

const APP_VERSION = '1.0.0';

type Nav = (tab: Tab, sub?: string) => void;

export function SettingsPage({ navigate }: { navigate: Nav }) {
  const { t } = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-2">
        <IconButton label={t.common.back} onClick={() => (history.length > 1 ? history.back() : navigate('today'))} className="-ml-2">
          <ArrowLeft />
        </IconButton>
        <div className="min-w-0 flex-1">
          <PageHeading title={t.settings.title} />
        </div>
      </div>
      <ProfileCard />
      <AppearanceCard />
      <DataCard />
      <AboutCard />
    </div>
  );
}

/* ---------------- Profile & dates ---------------- */

function ProfileCard() {
  const { settings, update, t, locale } = useSettings();
  const ids = { name: useId(), date: useId(), dateStatus: useId(), water: useId() };
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(settings.name);
  const [method, setMethod] = useState<DatingMethod>(settings.datingMethod);
  const [date, setDate] = useState((settings.datingMethod === 'lmp' ? settings.lmp : settings.edd) ?? '');

  useEffect(() => setName(settings.name), [settings.name]);
  useEffect(() => {
    const cleared = !settings.lmp && !settings.edd;
    setMethod(settings.datingMethod);
    if (cleared || document.activeElement !== dateInputRef.current) {
      setDate((settings.datingMethod === 'lmp' ? settings.lmp : settings.edd) ?? '');
    }
  }, [settings.datingMethod, settings.lmp, settings.edd]);

  const storedFor = (m: DatingMethod) => (m === 'lmp' ? settings.lmp : settings.edd) ?? '';
  const candidate = method === 'lmp' ? { datingMethod: method, lmp: date || undefined } : { datingMethod: method, edd: date || undefined };
  const plausible = isValidISODate(date) && isPlausible(candidate);
  const status = plausible ? getStatus(candidate) : null;
  const hasSavedDates = Boolean(settings.lmp || settings.edd);
  const invalidDate = Boolean(date) && !plausible;

  const handleMethodChange = (m: DatingMethod) => {
    let nextDate = '';
    if (isValidISODate(date) && isPlausible(candidate)) {
      const synced = syncPregnancyDates(
        method,
        method === 'lmp' ? date : undefined,
        method === 'edd' ? date : undefined,
      );
      nextDate = (m === 'lmp' ? synced.lmp : synced.edd) ?? '';
    } else {
      nextDate = storedFor(m);
    }
    setMethod(m);
    setDate(nextDate);
    const nextCandidate = m === 'lmp' ? { datingMethod: m, lmp: nextDate || undefined } : { datingMethod: m, edd: nextDate || undefined };
    if (isValidISODate(nextDate) && isPlausible(nextCandidate)) {
      void update(m === 'lmp' ? { datingMethod: 'lmp', lmp: nextDate } : { datingMethod: 'edd', edd: nextDate });
    }
  };

  const handleDateChange = (val: string) => {
    setDate(val);
    if (!isValidISODate(val)) return;
    const nextCandidate = method === 'lmp' ? { datingMethod: method, lmp: val } : { datingMethod: method, edd: val };
    if (isPlausible(nextCandidate)) {
      void update(method === 'lmp' ? { datingMethod: 'lmp', lmp: val } : { datingMethod: 'edd', edd: val });
    }
  };

  const clearDates = () => {
    setDate('');
    void update({ lmp: undefined, edd: undefined });
  };

  return (
    <Card>
      <CardTitle icon={<User />}>{t.settings.profile}</CardTitle>
      <label htmlFor={ids.name} className="label">
        {t.settings.name}
      </label>
      <input
        id={ids.name}
        className="field"
        value={name}
        autoComplete="given-name"
        onChange={(e) => setName(e.target.value)}
        onBlur={() => update({ name: name.trim() || 'Claudia' })}
      />

      <div className="mt-5 flex items-center justify-between gap-2">
        <p className="label mb-0">{t.settings.dates}</p>
        {hasSavedDates && (
          <button
            type="button"
            onClick={clearDates}
            className="inline-flex min-h-11 items-center rounded-xl px-2.5 text-sm font-semibold text-muted transition hover:bg-card-2 hover:text-danger active:scale-[0.98]"
          >
            {t.settings.clearDates}
          </button>
        )}
      </div>
      <Segmented<DatingMethod>
        label={t.onboarding.methodLabel}
        value={method}
        onChange={handleMethodChange}
        options={[
          { value: 'lmp', label: 'LMP' },
          { value: 'edd', label: 'EDD' },
        ]}
      />
      <label htmlFor={ids.date} className="label mt-3">
        {method === 'lmp' ? t.onboarding.lmpLabel : t.onboarding.eddLabel}
      </label>
      <input
        ref={dateInputRef}
        id={ids.date}
        type="date"
        className="field"
        value={date}
        max={method === 'lmp' ? todayISO() : undefined}
        aria-invalid={invalidDate || undefined}
        aria-describedby={ids.dateStatus}
        onChange={(e) => handleDateChange(e.target.value)}
      />
      <p id={ids.dateStatus} role="status" aria-live="polite" className={cx('mt-2 min-h-5 text-sm font-semibold', invalidDate ? 'text-danger' : 'text-sage')}>
        {status && (
          <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span>{t.onboarding.preview(status.week, status.day, fmtDate(status.edd, locale, { day: 'numeric', month: 'long', year: 'numeric' }))}</span>
            <span className="inline-flex items-center gap-1 text-xs font-bold">
              <Check className="size-3.5" aria-hidden="true" />
              {t.settings.datesSaved}
            </span>
          </span>
        )}
        {invalidDate && t.onboarding.implausible}
      </p>

      <label htmlFor={ids.water} className="label mt-5">
        {t.settings.waterGoal}
      </label>
      <div className="flex items-center gap-3">
        <IconButton label="−" onClick={() => update({ waterGoal: Math.max(4, settings.waterGoal - 1) })} className="bg-card-2">
          <Minus />
        </IconButton>
        <output id={ids.water} className="tabular min-w-10 text-center font-display text-2xl font-semibold">
          {settings.waterGoal}
        </output>
        <IconButton label="+" onClick={() => update({ waterGoal: Math.min(16, settings.waterGoal + 1) })} className="bg-card-2">
          <Plus />
        </IconButton>
      </div>
    </Card>
  );
}

/* ---------------- Appearance & language ---------------- */

function useSystemDark() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const on = () => setDark(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return dark;
}

function AppearanceCard() {
  const { settings, update, t } = useSettings();
  const sysDark = useSystemDark();
  return (
    <Card>
      <CardTitle icon={<Palette />}>{t.settings.appearance}</CardTitle>
      <p className="label">{t.settings.theme}</p>
      <div role="radiogroup" aria-label={t.settings.theme} className="grid grid-cols-3 gap-2">
        {(
          [
            { v: 'system', icon: <SunMoon />, label: t.settings.themeSystem },
            { v: 'light', icon: <Sun />, label: t.settings.themeLight },
            { v: 'dark', icon: <Moon />, label: t.settings.themeDark },
          ] as { v: ThemePref; icon: ReactNode; label: string }[]
        ).map((o) => {
          const active = settings.theme === o.v;
          return (
            <button
              key={o.v}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => update({ theme: o.v })}
              className={cx(
                'flex min-h-20 flex-col items-center justify-center gap-1 rounded-[22px] border px-2 text-center text-sm font-bold transition active:scale-[0.97] [&>svg]:size-6',
                active ? 'border-gold-bright bg-gold-soft text-gold shadow-[var(--shadow-pill)]' : 'border-line bg-card-2 text-muted hover:text-ink',
              )}
            >
              {o.icon}
              <span className="leading-tight">{o.label}</span>
            </button>
          );
        })}
      </div>
      {settings.theme === 'system' && (
        <p className="mt-2 text-sm text-muted">{t.settings.systemCurrently(sysDark ? t.settings.themeDark : t.settings.themeLight)}</p>
      )}

      <p className="label mt-5">{t.common.language}</p>
      <Segmented<Lang>
        label={t.common.language}
        value={settings.lang}
        onChange={(l) => update({ lang: l })}
        options={[
          { value: 'en', label: 'English' },
          { value: 'af', label: 'Afrikaans' },
        ]}
      />
    </Card>
  );
}

/* ---------------- Backup / restore / print / wipe ---------------- */

function DataCard() {
  const { t } = useSettings();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ text: string; tone: 'ok' | 'err' } | null>(null);
  const [busy, setBusy] = useState(false);

  const doBackup = async () => {
    setBusy(true);
    try {
      await shareOrDownloadBackup();
      setMsg({ text: t.settings.exported, tone: 'ok' });
    } catch {
      setMsg({ text: t.settings.restoreFailed, tone: 'err' });
    } finally {
      setBusy(false);
    }
  };

  const onFile = async (file: File | undefined) => {
    if (fileRef.current) fileRef.current.value = '';
    if (!file) return;
    if (!confirm(t.settings.confirmRestore)) return;
    setBusy(true);
    try {
      const n = await importBackup(await file.text());
      setMsg({ text: t.settings.restored(n), tone: 'ok' });
    } catch {
      setMsg({ text: t.settings.restoreFailed, tone: 'err' });
    } finally {
      setBusy(false);
    }
  };

  const doWipe = async () => {
    if (!confirm(t.settings.confirmWipe)) return;
    try {
      ['sunbloom-kick-session', 'sunbloom-contraction-active'].forEach((k) => localStorage.removeItem(k));
    } catch {
      /* ignore */
    }
    await wipeAll();
    location.hash = '/today';
  };

  return (
    <Card>
      <CardTitle icon={<Download />}>{t.settings.data}</CardTitle>
      <div className="flex flex-col gap-4">
        <Row title={t.settings.backup} desc={t.settings.backupDesc}>
          <Button variant="primary" onClick={doBackup} disabled={busy}>
            <Download aria-hidden="true" />
            {t.settings.backup}
          </Button>
        </Row>
        <Row title={t.settings.restore} desc={t.settings.restoreDesc}>
          <Button variant="secondary" onClick={() => fileRef.current?.click()} disabled={busy}>
            <Upload aria-hidden="true" />
            {t.settings.restore}
          </Button>
          <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </Row>
        {msg && (
          <p role="status" className={cx('rounded-xl p-3 text-sm font-semibold', msg.tone === 'ok' ? 'bg-sage-soft text-sage' : 'bg-danger-soft text-danger')}>
            {msg.text}
          </p>
        )}
        <Row title={t.settings.print} desc={t.settings.printDesc}>
          <Button variant="sage" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            {t.settings.printNow}
          </Button>
        </Row>
        <hr className="border-line" />
        <Row title={t.settings.wipe} desc={t.settings.wipeDesc}>
          <Button variant="danger" onClick={doWipe}>
            <Trash2 aria-hidden="true" />
            {t.settings.wipe}
          </Button>
        </Row>
      </div>
    </Card>
  );
}

function Row({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-bold">{title}</p>
      <p className="mb-2 text-sm text-muted">{desc}</p>
      {children}
    </div>
  );
}

/* ---------------- About ---------------- */

function AboutCard() {
  const { t } = useSettings();
  const [offline, setOffline] = useState(() => !!navigator.serviceWorker?.controller);
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    const onOffline = () => setOffline(true);
    const onUpdate = () => setUpdateReady(true);
    window.addEventListener('sunbloom:offline-ready', onOffline);
    window.addEventListener('sunbloom:update-ready', onUpdate);
    return () => {
      window.removeEventListener('sunbloom:offline-ready', onOffline);
      window.removeEventListener('sunbloom:update-ready', onUpdate);
    };
  }, []);

  return (
    <Card>
      <CardTitle icon={<Info />}>{t.settings.about}</CardTitle>
      <p className="text-sm leading-relaxed">{t.settings.aboutBody}</p>
      {offline && (
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-sage">
          <WifiOff className="size-4" aria-hidden="true" />
          {t.settings.offlineReady}
        </p>
      )}
      {updateReady && (
        <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-gold-soft p-3 text-sm font-semibold">
          <span className="flex-1">{t.settings.updateReady}</span>
          <Button variant="secondary" className="min-h-10" aria-label={t.settings.updateReady} onClick={() => location.reload()}>
            <RotateCcw aria-hidden="true" />
          </Button>
        </div>
      )}
      <p className="mt-3 text-xs text-muted">{t.common.disclaimer}</p>
      <p className="tabular mt-2 text-xs text-muted">
        {t.settings.version} {APP_VERSION}
      </p>
    </Card>
  );
}
