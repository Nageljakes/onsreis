import { useState, type FormEvent } from 'react';
import { Activity, Check, HeartPulse, History, Scale, Trash2 } from 'lucide-react';
import { Badge, Button, Card, CardTitle, Chip, EmptyState, IconButton, cx } from '../../components/ui';
import { put, remove, uid } from '../../db/db';
import { useCollection } from '../../db/hooks';
import { fmtDateTime } from '../../lib/format';
import { useSettings } from '../../state/SettingsContext';
import type { Mood, SymptomId, VitalsEntry } from '../../types';
import { Banner, EmergencyLinks, TS } from './shared';
import { TrendChart } from './TrendChart';

const SYMPTOMS: SymptomId[] = ['nausea', 'heartburn', 'backache', 'swelling', 'cravings', 'fatigue', 'headache', 'insomnia'];
const SYMPTOM_EMOJI: Record<SymptomId, string> = {
  nausea: '🤢',
  heartburn: '🔥',
  backache: '🦴',
  swelling: '💧',
  cravings: '🍫',
  fatigue: '😴',
  headache: '🤕',
  insomnia: '🌙',
};
const SCALE: Mood[] = [1, 2, 3, 4, 5];
const MOOD_EMOJI = ['😔', '😕', '🙂', '😊', '🌸'];
const ENERGY_EMOJI = ['🪫', '🥱', '🙂', '💪', '⚡'];

export type BpLevel = 'normal' | 'high' | 'veryHigh';

export function bpLevel(sys?: number, dia?: number): BpLevel {
  if ((sys ?? 0) >= 160 || (dia ?? 0) >= 110) return 'veryHigh';
  if ((sys ?? 0) >= 140 || (dia ?? 0) >= 90) return 'high';
  return 'normal';
}

/** Parse a user-typed number (accepts "68,5" as well as "68.5"); undefined if blank/invalid/out of range. */
function parseNum(v: string, min: number, max: number): { value?: number; invalid: boolean } {
  const s = v.trim().replace(',', '.');
  if (!s) return { invalid: false };
  const n = Number(s);
  if (!Number.isFinite(n) || n < min || n > max) return { invalid: true };
  return { value: n, invalid: false };
}

function BpWarning({ level }: { level: BpLevel }) {
  const { t } = useSettings();
  if (level === 'normal') return null;
  if (level === 'veryHigh') {
    return (
      <Banner tone="danger" role="alert">
        <p className="font-semibold">{t.vitals.bpVeryHigh}</p>
        <EmergencyLinks />
      </Banner>
    );
  }
  return (
    <Banner tone="gold" role="alert">
      <p>{t.vitals.bpHigh}</p>
    </Banner>
  );
}

function ScalePicker({
  label,
  value,
  onChange,
  labels,
  emoji,
}: {
  label: string;
  value?: Mood;
  onChange: (v?: Mood) => void;
  labels: string[];
  emoji: string[];
}) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className="grid grid-cols-5 gap-1.5">
        {SCALE.map((n) => {
          const active = value === n;
          return (
            <button
              key={n}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? undefined : n)}
              className={cx(
                'flex min-h-16 min-w-0 flex-col items-center justify-center gap-0.5 rounded-2xl border px-0.5 py-1.5 text-[0.65rem] leading-tight tracking-tight font-bold transition active:scale-[0.97]',
                active ? 'border-gold bg-gold-bright text-on-gold shadow-soft' : 'border-line bg-canvas text-muted hover:bg-gold-soft',
              )}
            >
              <span className="text-xl leading-none" aria-hidden="true">
                {emoji[n - 1]}
              </span>
              <span className="w-full truncate text-center">{labels[n - 1]}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Vitals() {
  const { t, L, locale } = useSettings();
  const { items } = useCollection('vitals', (a, b) => b.at.localeCompare(a.at));

  const [weight, setWeight] = useState('');
  const [sys, setSys] = useState('');
  const [dia, setDia] = useState('');
  const [mood, setMood] = useState<Mood>();
  const [energy, setEnergy] = useState<Mood>();
  const [symptoms, setSymptoms] = useState<SymptomId[]>([]);
  const [notes, setNotes] = useState('');
  const [lastSaved, setLastSaved] = useState<VitalsEntry | null>(null);

  const w = parseNum(weight, 30, 250);
  const s = parseNum(sys, 60, 260);
  const d = parseNum(dia, 30, 180);
  const anyInvalid = w.invalid || s.invalid || d.invalid;
  const hasContent =
    w.value !== undefined || s.value !== undefined || d.value !== undefined || !!mood || !!energy || symptoms.length > 0 || notes.trim() !== '';

  const formLevel = bpLevel(s.value, d.value);
  const showLevel = s.value !== undefined || d.value !== undefined ? formLevel : lastSaved ? bpLevel(lastSaved.systolic, lastSaved.diastolic) : 'normal';

  const toggleSymptom = (id: SymptomId) =>
    setSymptoms((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (anyInvalid || !hasContent) return;
    const entry: VitalsEntry = {
      id: uid(),
      at: new Date().toISOString(),
      weightKg: w.value,
      systolic: s.value,
      diastolic: d.value,
      mood,
      energy,
      symptoms,
      notes: notes.trim() || undefined,
    };
    await put('vitals', entry);
    setLastSaved(entry);
    setWeight('');
    setSys('');
    setDia('');
    setMood(undefined);
    setEnergy(undefined);
    setSymptoms([]);
    setNotes('');
  };

  const onDelete = async (id: string) => {
    if (!confirm(t.common.confirmDelete)) return;
    await remove('vitals', id);
    if (lastSaved?.id === id) setLastSaved(null);
  };

  const recent = items.slice(0, 30);
  const bpPoints = recent.filter((v) => v.systolic !== undefined && v.diastolic !== undefined);
  const weightPoints = recent.filter((v) => v.weightKg !== undefined);

  return (
    <div className="space-y-4">
      <Card>
        <CardTitle icon={<Activity />}>{t.vitals.logToday}</CardTitle>
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <div>
            <label className="label" htmlFor="v-weight">
              {t.vitals.weight}
            </label>
            <input
              id="v-weight"
              className="field tabular"
              inputMode="decimal"
              autoComplete="off"
              enterKeyHint="next"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="68.5"
              aria-invalid={w.invalid || undefined}
              aria-describedby={w.invalid ? 'v-weight-err' : undefined}
            />
            {w.invalid && (
              <p id="v-weight-err" className="mt-1 text-sm font-semibold text-danger">
                {L(TS.checkValue)}
              </p>
            )}
          </div>

          <fieldset>
            <legend className="label">{t.vitals.bp}</legend>
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <input
                  className="field tabular text-center"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="off"
                  aria-label={t.vitals.systolic}
                  aria-invalid={s.invalid || undefined}
                  placeholder="120"
                  value={sys}
                  onChange={(e) => setSys(e.target.value)}
                />
                <span className="mt-1 block text-center text-xs text-muted" aria-hidden="true">
                  {t.vitals.systolic}
                </span>
              </div>
              <span className="-mt-5 text-2xl text-muted" aria-hidden="true">
                /
              </span>
              <div className="min-w-0 flex-1">
                <input
                  className="field tabular text-center"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="off"
                  aria-label={t.vitals.diastolic}
                  aria-invalid={d.invalid || undefined}
                  placeholder="80"
                  value={dia}
                  onChange={(e) => setDia(e.target.value)}
                />
                <span className="mt-1 block text-center text-xs text-muted" aria-hidden="true">
                  {t.vitals.diastolic}
                </span>
              </div>
            </div>
            {(s.invalid || d.invalid) && <p className="mt-1 text-sm font-semibold text-danger">{L(TS.checkValue)}</p>}
          </fieldset>

          <div aria-live="polite">
            <BpWarning level={showLevel} />
          </div>

          <ScalePicker label={t.vitals.mood} value={mood} onChange={setMood} labels={t.vitals.moods} emoji={MOOD_EMOJI} />
          <ScalePicker label={t.vitals.energy} value={energy} onChange={setEnergy} labels={t.vitals.energies} emoji={ENERGY_EMOJI} />

          <fieldset>
            <legend className="label">{t.vitals.symptoms}</legend>
            <div className="flex flex-wrap gap-2">
              {SYMPTOMS.map((id) => (
                <Chip key={id} active={symptoms.includes(id)} onClick={() => toggleSymptom(id)}>
                  <span aria-hidden="true">{SYMPTOM_EMOJI[id]}</span>
                  {t.symptoms[id]}
                  {symptoms.includes(id) && <Check aria-hidden="true" />}
                </Chip>
              ))}
            </div>
          </fieldset>

          <div>
            <label className="label" htmlFor="v-notes">
              {t.vitals.notes} <span className="font-normal">({t.common.optional})</span>
            </label>
            <textarea id="v-notes" className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>

          <Button type="submit" block disabled={anyInvalid || !hasContent}>
            <Check aria-hidden="true" />
            {t.vitals.saveLog}
          </Button>
          <p className="sr-only" aria-live="polite">
            {lastSaved ? t.vitals.saved : ''}
          </p>
        </form>
      </Card>

      <Card>
        <CardTitle icon={<HeartPulse />}>{t.vitals.bpTrend}</CardTitle>
        {bpPoints.length ? (
          <TrendChart
            locale={locale}
            ariaLabel={`${t.vitals.bpTrend}. ${L(TS.latest)}: ${bpPoints[0].systolic}/${bpPoints[0].diastolic} mmHg`}
            series={[
              { label: L(TS.systolicLine), color: 'var(--c-gold)', points: bpPoints.map((v) => ({ x: Date.parse(v.at), y: v.systolic! })) },
              { label: L(TS.diastolicLine), color: 'var(--c-sage)', points: bpPoints.map((v) => ({ x: Date.parse(v.at), y: v.diastolic! })) },
            ]}
            refLines={[
              { y: 140, color: 'var(--c-danger)' },
              { y: 90, color: 'var(--c-danger)' },
            ]}
          />
        ) : (
          <p className="text-muted">{t.vitals.noData}</p>
        )}
      </Card>

      <Card>
        <CardTitle icon={<Scale />}>{t.vitals.weightTrend}</CardTitle>
        {weightPoints.length ? (
          <TrendChart
            locale={locale}
            decimals={1}
            ariaLabel={`${t.vitals.weightTrend}. ${L(TS.latest)}: ${weightPoints[0].weightKg} kg`}
            series={[{ label: t.vitals.weight, color: 'var(--c-gold)', points: weightPoints.map((v) => ({ x: Date.parse(v.at), y: v.weightKg! })) }]}
          />
        ) : (
          <p className="text-muted">{t.vitals.noData}</p>
        )}
      </Card>

      <Card>
        <CardTitle icon={<History />}>{t.vitals.history}</CardTitle>
        {items.length === 0 ? (
          <EmptyState>{L(TS.noVitals)}</EmptyState>
        ) : (
          <ul className="-mx-1 divide-y divide-line">
            {items.map((v) => {
              const level = bpLevel(v.systolic, v.diastolic);
              return (
                <li key={v.id} className="flex items-start gap-2 px-1 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-muted">{fmtDateTime(v.at, locale)}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      {v.systolic !== undefined && v.diastolic !== undefined && (
                        <span className={cx('tabular font-semibold', level === 'veryHigh' ? 'text-danger' : '')}>
                          {v.systolic}/{v.diastolic} <span className="text-xs font-normal text-muted">mmHg</span>
                        </span>
                      )}
                      {v.systolic !== undefined && v.diastolic === undefined && <span className="tabular font-semibold">{v.systolic}/–</span>}
                      {v.systolic === undefined && v.diastolic !== undefined && <span className="tabular font-semibold">–/{v.diastolic}</span>}
                      {v.weightKg !== undefined && (
                        <span className="tabular font-semibold">
                          {v.weightKg.toLocaleString(locale, { maximumFractionDigits: 1 })} <span className="text-xs font-normal text-muted">kg</span>
                        </span>
                      )}
                      {level !== 'normal' && <Badge tone={level === 'veryHigh' ? 'danger' : 'gold'}>≥ {level === 'veryHigh' ? '160/110' : '140/90'}</Badge>}
                    </div>
                    {(v.mood || v.energy) && (
                      <p className="mt-1 text-sm">
                        {v.mood && (
                          <span className="mr-3">
                            <span aria-hidden="true">{MOOD_EMOJI[v.mood - 1]}</span> {t.vitals.mood}: {t.vitals.moods[v.mood - 1]}
                          </span>
                        )}
                        {v.energy && (
                          <span>
                            <span aria-hidden="true">{ENERGY_EMOJI[v.energy - 1]}</span> {t.vitals.energy}: {t.vitals.energies[v.energy - 1]}
                          </span>
                        )}
                      </p>
                    )}
                    {v.symptoms.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {v.symptoms.map((sid) => (
                          <Badge key={sid} tone="sage">
                            <span aria-hidden="true">{SYMPTOM_EMOJI[sid]}</span>
                            {t.symptoms[sid]}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {v.notes && <p className="mt-1.5 text-sm whitespace-pre-line text-muted">{v.notes}</p>}
                  </div>
                  <IconButton label={L(TS.deleteEntry)} onClick={() => onDelete(v.id)} className="text-muted hover:text-danger">
                    <Trash2 />
                  </IconButton>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
