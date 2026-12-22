import { useId, useState } from 'react';
import { Lock, Sprout } from 'lucide-react';
import { useSettings } from '../../state/SettingsContext';
import { Button, Segmented, cx } from '../../components/ui';
import { GrowingSunflower } from '../../components/art/GrowingSunflower';
import { BloomieMascot } from '../../components/art/ClayArt';
import { getStatus, isPlausible, isValidISODate, syncPregnancyDates, todayISO } from '../../lib/pregnancy';
import { fmtDate } from '../../lib/format';
import type { DatingMethod, Lang } from '../../types';

export function Onboarding() {
  const { settings, update, t, lang, locale } = useSettings();
  const [name, setName] = useState(settings.name || 'Claudia');
  const [method, setMethod] = useState<DatingMethod>(settings.datingMethod);
  const [date, setDate] = useState((method === 'lmp' ? settings.lmp : settings.edd) ?? '');
  const ids = { name: useId(), date: useId() };

  const dates = method === 'lmp' ? { datingMethod: method, lmp: date || undefined } : { datingMethod: method, edd: date || undefined };
  const status = date ? getStatus(dates) : null;
  const plausible = date ? isPlausible(dates) : false;

  const finish = (withDates: boolean) =>
    update({
      name: name.trim() || 'Claudia',
      datingMethod: method,
      ...(withDates && plausible
        ? method === 'lmp'
          ? { lmp: date, edd: undefined }
          : { edd: date, lmp: undefined }
        : { lmp: undefined, edd: undefined }),
      onboarded: true,
    });

  const previewWeek = status && plausible ? Math.min(40, Math.max(4, status.week)) : 4;

  return (
    <div
      className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-5"
      style={{ paddingTop: 'calc(var(--safe-top) + 1rem)', paddingBottom: 'calc(var(--safe-bottom) + 1.5rem)' }}
    >
      <div className="flex justify-end">
        <Segmented<Lang>
          label={t.common.language}
          value={lang}
          onChange={(l) => update({ lang: l })}
          options={[
            { value: 'en', label: 'EN' },
            { value: 'af', label: 'AF' },
          ]}
          className="w-32"
        />
      </div>

      <div className="mt-2 flex flex-col items-center text-center">
        <div className="relative flex items-end justify-center gap-2">
          <GrowingSunflower week={previewWeek} className="h-40 w-auto" title={t.today.yourSunflower} />
          <BloomieMascot variant="float" className="mb-2 w-24 drop-shadow-[0_12px_20px_rgb(255_77_121/0.22)]" />
        </div>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.03em]">{t.onboarding.welcome}</h1>
        <p className="mt-2 max-w-sm text-muted">{t.onboarding.intro}</p>
      </div>

      <form
        className="card linen mt-6 flex flex-col gap-5 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (plausible) finish(true);
        }}
      >
        <div>
          <label htmlFor={ids.name} className="label">
            {t.onboarding.nameLabel}
          </label>
          <input
            id={ids.name}
            className="field"
            value={name}
            autoComplete="given-name"
            enterKeyHint="next"
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <p className="label">{t.onboarding.methodLabel}</p>
          <Segmented<DatingMethod>
            label={t.onboarding.methodLabel}
            value={method}
            onChange={(m) => {
              if (isValidISODate(date) && isPlausible(dates)) {
                const synced = syncPregnancyDates(
                  method,
                  method === 'lmp' ? date : undefined,
                  method === 'edd' ? date : undefined,
                );
                setDate((m === 'lmp' ? synced.lmp : synced.edd) ?? '');
              } else {
                setDate('');
              }
              setMethod(m);
            }}
            options={[
              { value: 'lmp', label: 'LMP' },
              { value: 'edd', label: 'EDD' },
            ]}
          />
          <p className="mt-2 text-sm text-muted">{method === 'lmp' ? t.onboarding.methodLmp : t.onboarding.methodEdd}</p>
        </div>

        <div>
          <label htmlFor={ids.date} className="label">
            {method === 'lmp' ? t.onboarding.lmpLabel : t.onboarding.eddLabel}
          </label>
          <input
            id={ids.date}
            type="date"
            className="field"
            value={date}
            max={method === 'lmp' ? todayISO() : undefined}
            onChange={(e) => setDate(e.target.value)}
          />
          <p
            aria-live="polite"
            className={cx('mt-2 min-h-6 text-sm font-semibold', date && !plausible ? 'text-danger' : 'text-sage')}
          >
            {date && status && plausible && t.onboarding.preview(status.week, status.day, fmtDate(status.edd, locale, { day: 'numeric', month: 'long', year: 'numeric' }))}
            {date && !plausible && t.onboarding.implausible}
          </p>
        </div>

        <Button type="submit" block disabled={!plausible}>
          <Sprout aria-hidden="true" />
          {t.onboarding.begin}
        </Button>
        <Button variant="ghost" block onClick={() => finish(false)}>
          {t.onboarding.skipDates}
        </Button>
      </form>

      <p className="mt-5 flex items-start gap-2 text-sm text-muted">
        <Lock className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
        {t.onboarding.privacy}
      </p>
      <p className="mt-2 text-xs text-muted">{t.common.disclaimer}</p>
    </div>
  );
}
