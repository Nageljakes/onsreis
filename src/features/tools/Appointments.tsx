import { useState, type FormEvent } from 'react';
import { CalendarHeart, CheckCircle2, Circle, Clock, MapPin, MessageCircleQuestion, Plus, Sprout, Trash2 } from 'lucide-react';
import { Badge, Button, Card, CardTitle, EmptyState, IconButton, Segmented, Sheet, cx } from '../../components/ui';
import { put, remove, uid } from '../../db/db';
import { useCollection } from '../../db/hooks';
import { MILESTONES } from '../../data/content';
import { fmtDate, fmtTime, toLocalInputValue } from '../../lib/format';
import { todayISO } from '../../lib/pregnancy';
import { useSettings } from '../../state/SettingsContext';
import type { Appointment } from '../../types';
import { TS } from './shared';

type View = 'upcoming' | 'past';

interface Draft {
  id?: string;
  title: string;
  at: string;
  place: string;
  notes: string;
  done: boolean;
}

const emptyDraft = (): Draft => ({ title: '', at: toLocalInputValue(), place: '', notes: '', done: false });

function AppointmentsList() {
  const { t, L, locale } = useSettings();
  const { items } = useCollection('appointments', (a, b) => a.at.localeCompare(b.at));
  const [view, setView] = useState<View>('upcoming');
  const [draft, setDraft] = useState<Draft | null>(null);

  const today = todayISO();
  const isUpcoming = (a: Appointment) => !a.done && a.at.slice(0, 10) >= today;
  const upcoming = items.filter(isUpcoming);
  const past = items.filter((a) => !isUpcoming(a)).reverse();
  const list = view === 'upcoming' ? upcoming : past;

  const save = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!draft || !draft.title.trim() || !draft.at) return;
    await put('appointments', {
      id: draft.id ?? uid(),
      title: draft.title.trim(),
      at: draft.at,
      place: draft.place.trim() || undefined,
      notes: draft.notes.trim() || undefined,
      done: draft.done,
    });
    setDraft(null);
  };

  const edit = (a: Appointment) => setDraft({ id: a.id, title: a.title, at: a.at, place: a.place ?? '', notes: a.notes ?? '', done: a.done });

  const del = async (a: Appointment) => {
    if (!confirm(t.common.confirmDelete)) return;
    await remove('appointments', a.id);
  };

  return (
    <Card>
      <CardTitle icon={<CalendarHeart />}>{t.tools.appointments}</CardTitle>
      <Segmented
        label={L(TS.apptView)}
        value={view}
        onChange={setView}
        options={[
          { value: 'upcoming', label: `${t.appts.upcoming}${upcoming.length ? ` (${upcoming.length})` : ''}` },
          { value: 'past', label: `${t.appts.past}${past.length ? ` (${past.length})` : ''}` },
        ]}
      />

      {list.length === 0 ? (
        <EmptyState>{view === 'upcoming' ? t.appts.empty : L(TS.noPast)}</EmptyState>
      ) : (
        <ul className="mt-3 space-y-2">
          {list.map((a) => {
            const d = new Date(a.at);
            return (
              <li key={a.id} className={cx('flex items-stretch gap-1 rounded-2xl border border-line bg-canvas', a.done && 'opacity-80')}>
                <button
                  type="button"
                  onClick={() => edit(a)}
                  className="flex min-w-0 flex-1 items-start gap-3 rounded-2xl p-3 text-left transition hover:bg-card-2"
                  aria-label={`${L(TS.editAppt)}: ${a.title}`}
                >
                  <span className="grid w-12 shrink-0 place-items-center rounded-xl bg-gold-soft py-1.5 text-center leading-none">
                    <span className="text-[0.65rem] font-bold text-muted uppercase">{fmtDate(d, locale, { month: 'short' })}</span>
                    <span className="tabular font-display text-xl font-semibold">{d.getDate()}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cx('block font-semibold', a.done && 'line-through decoration-muted')}>{a.title}</span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {fmtDate(d, locale, { weekday: 'short' })} {fmtTime(d, locale)}
                      </span>
                      {a.place && (
                        <span className="inline-flex min-w-0 items-center gap-1">
                          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{a.place}</span>
                        </span>
                      )}
                    </span>
                    {a.done && (
                      <span className="mt-1 inline-block">
                        <Badge tone="sage">{L(TS.attended)}</Badge>
                      </span>
                    )}
                  </span>
                </button>
                <div className="flex shrink-0 flex-col justify-center">
                  <IconButton
                    label={`${t.appts.markDone}: ${a.title}`}
                    aria-pressed={a.done}
                    onClick={() => put('appointments', { ...a, done: !a.done })}
                    className={a.done ? 'text-sage' : 'text-muted'}
                  >
                    {a.done ? <CheckCircle2 /> : <Circle />}
                  </IconButton>
                  <IconButton label={`${L(TS.deleteAppt)}: ${a.title}`} onClick={() => del(a)} className="text-muted hover:text-danger">
                    <Trash2 />
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Button block variant="secondary" className="mt-3" onClick={() => setDraft(emptyDraft())}>
        <Plus aria-hidden="true" />
        {t.appts.add}
      </Button>

      <Sheet
        open={draft !== null}
        onClose={() => setDraft(null)}
        title={draft?.id ? L(TS.editAppt) : t.appts.add}
        footer={
          <>
            <Button variant="secondary" className="flex-1" onClick={() => setDraft(null)}>
              {t.common.cancel}
            </Button>
            <Button className="flex-1" onClick={() => save()} disabled={!draft?.title.trim() || !draft?.at}>
              {t.common.save}
            </Button>
          </>
        }
      >
        {draft && (
          <form onSubmit={save} className="space-y-4">
            <div>
              <label className="label" htmlFor="ap-title">
                {t.appts.titleLabel}
              </label>
              <input
                id="ap-title"
                className="field"
                value={draft.title}
                placeholder={t.appts.titlePlaceholder}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                enterKeyHint="next"
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="ap-at">
                {t.appts.when}
              </label>
              <input
                id="ap-at"
                type="datetime-local"
                className="field tabular"
                value={draft.at}
                onChange={(e) => setDraft({ ...draft, at: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="ap-place">
                {t.appts.place} <span className="font-normal">({t.common.optional})</span>
              </label>
              <input id="ap-place" className="field" value={draft.place} onChange={(e) => setDraft({ ...draft, place: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="ap-notes">
                {t.appts.notes} <span className="font-normal">({t.common.optional})</span>
              </label>
              <textarea id="ap-notes" className="field" rows={3} value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} />
            </div>
            {draft.id && (
              <label className="flex min-h-12 items-center gap-3 font-semibold">
                <input type="checkbox" className="size-5" checked={draft.done} onChange={(e) => setDraft({ ...draft, done: e.target.checked })} />
                {t.appts.markDone}
              </label>
            )}
            <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
          </form>
        )}
      </Sheet>
    </Card>
  );
}

function Milestones() {
  const { t, L, locale } = useSettings();
  const { items } = useCollection('milestones');
  const state = new Map(items.map((m) => [m.id, m]));
  const doneCount = MILESTONES.filter((m) => state.get(m.id)?.done).length;

  const toggle = (id: string) => {
    const done = !state.get(id)?.done;
    return put('milestones', done ? { id, done, date: todayISO() } : { id, done });
  };

  return (
    <Card>
      <CardTitle icon={<Sprout />} action={<Badge tone="sage">{t.checklists.progress(doneCount, MILESTONES.length)}</Badge>}>
        {t.appts.milestones}
      </CardTitle>
      <ul className="space-y-2">
        {MILESTONES.map((m) => {
          const s = state.get(m.id);
          const done = !!s?.done;
          return (
            <li key={m.id}>
              <label
                className={cx(
                  'flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border p-3 transition',
                  done ? 'border-sage/40 bg-sage-soft' : 'border-line bg-canvas hover:bg-card-2',
                )}
              >
                <input type="checkbox" className="mt-1 size-5 shrink-0" checked={done} onChange={() => toggle(m.id)} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <Badge tone={done ? 'sage' : 'gold'}>
                      {m.weeks} {L(TS.weeks)}
                    </Badge>
                    {done && s?.date && <span className="text-xs font-bold text-sage">✓ {fmtDate(s.date, locale)}</span>}
                  </span>
                  <span className={cx('mt-1 block font-semibold', done && 'text-muted line-through decoration-sage/60')}>{L(m.title)}</span>
                  <span className="mt-0.5 block text-sm text-muted">{L(m.detail)}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function Questions() {
  const { t, L } = useSettings();
  const { items } = useCollection('questions', (a, b) => Number(a.done) - Number(b.done) || a.createdAt.localeCompare(b.createdAt));
  const [text, setText] = useState('');

  const add = async (e: FormEvent) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    await put('questions', { id: uid(), text: v, done: false, createdAt: new Date().toISOString() });
    setText('');
  };

  return (
    <Card>
      <CardTitle icon={<MessageCircleQuestion />}>{t.appts.questions}</CardTitle>
      <form onSubmit={add} className="flex gap-2">
        <input
          className="field min-w-0 flex-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.appts.questionPlaceholder}
          aria-label={t.appts.questions}
          enterKeyHint="done"
        />
        <Button type="submit" disabled={!text.trim()} className="px-4">
          <Plus aria-hidden="true" />
          {t.common.add}
        </Button>
      </form>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{L(TS.noQuestions)}</p>
      ) : (
        <ul className="mt-3 divide-y divide-line">
          {items.map((q) => (
            <li key={q.id} className="flex items-center gap-1">
              <label className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 py-2">
                <input type="checkbox" className="size-5 shrink-0" checked={q.done} onChange={() => put('questions', { ...q, done: !q.done })} />
                <span className={cx('min-w-0 flex-1', q.done && 'text-muted line-through')}>{q.text}</span>
              </label>
              <IconButton label={`${L(TS.deleteQuestion)}: ${q.text}`} onClick={() => remove('questions', q.id)} className="text-muted hover:text-danger">
                <Trash2 />
              </IconButton>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function Appointments() {
  return (
    <div className="space-y-4">
      <AppointmentsList />
      <Milestones />
      <Questions />
    </div>
  );
}
