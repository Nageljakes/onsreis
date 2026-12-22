import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ListChecks, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { Button, Card, CardTitle, EmptyState, IconButton, cx } from '../../components/ui';
import { put, putMany, uid } from '../../db/db';
import { useCollection } from '../../db/hooks';
import { defaultChecklists } from '../../data/content';
import { useSettings } from '../../state/SettingsContext';
import type { Checklist, ChecklistItem } from '../../types';
import { TS } from './shared';

/** Group items by `group`, preserving first-appearance order. */
function groupItems(items: ChecklistItem[]): { group?: string; items: ChecklistItem[] }[] {
  const out: { group?: string; items: ChecklistItem[] }[] = [];
  for (const it of items) {
    let g = out.find((x) => x.group === it.group);
    if (!g) out.push((g = { group: it.group, items: [] }));
    g.items.push(it);
  }
  return out;
}

export function Checklists() {
  const { t, L, lang } = useSettings();
  const { items: lists, loading } = useCollection('checklists');
  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useState('');
  const seeded = useRef(false);

  useEffect(() => {
    if (loading || lists.length > 0 || seeded.current) return;
    seeded.current = true;
    putMany('checklists', defaultChecklists(lang));
  }, [loading, lists.length, lang]);

  // Default lists first in their canonical order, then any others by title.
  const order = defaultChecklists('en').map((c) => c.id);
  const sorted = [...lists].sort((a, b) => {
    const ia = order.indexOf(a.id);
    const ib = order.indexOf(b.id);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    return L(a.title).localeCompare(L(b.title));
  });
  const current = sorted.find((c) => c.id === selected) ?? sorted[0];

  if (!current) {
    return (
      <Card>
        <EmptyState>{t.common.nothingYet}</EmptyState>
      </Card>
    );
  }

  const total = current.items.length;
  const done = current.items.filter((i) => i.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const groups = groupItems(current.items);
  const hasNamedGroups = groups.some((g) => g.group);
  const defaultForCurrent = defaultChecklists(lang).find((c) => c.id === current.id);

  const save = (next: Checklist) => put('checklists', next);

  const toggle = (id: string) => save({ ...current, items: current.items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)) });

  const del = (id: string) => save({ ...current, items: current.items.filter((i) => i.id !== id) });

  const add = async (e: FormEvent) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    await save({ ...current, items: [...current.items, { id: uid(), text: v, done: false }] });
    setText('');
  };

  const restore = async () => {
    if (!defaultForCurrent || !confirm(t.checklists.confirmReset)) return;
    await save(defaultForCurrent);
  };

  return (
    <div className="space-y-4">
      <div
        role="radiogroup"
        aria-label={L(TS.chooseChecklist)}
        className="flex gap-2 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sorted.map((c) => {
          const active = c.id === current.id;
          return (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(c.id)}
              className={cx(
                'inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-bold whitespace-nowrap transition active:scale-[0.97]',
                active ? 'btn-clay border-transparent text-white' : 'border-line bg-card text-ink shadow-[var(--shadow-pill)] hover:bg-gold-soft/60',
              )}
            >
              {L(c.title)}
            </button>
          );
        })}
      </div>

      <Card>
        <CardTitle icon={<ListChecks />}>{L(current.title)}</CardTitle>

        <div className="mb-4">
          <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
            <span className="font-bold" aria-live="polite">
              {t.checklists.progress(done, total)}
            </span>
            <span className="tabular font-extrabold text-gold">{pct}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={L(current.title)}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-valuetext={t.checklists.progress(done, total)}
            className="h-3 overflow-hidden rounded-full bg-gold-soft"
          >
            <div
              className={cx('h-full rounded-full transition-[width] duration-500', pct === 100 ? 'bg-emerald' : 'bg-gold-bright')}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {total === 0 ? (
          <p className="py-4 text-center text-muted">{t.common.nothingYet}</p>
        ) : (
          <div className="space-y-4">
            {groups.map((g) => (
              <section key={g.group ?? '__none'} aria-label={g.group ?? (hasNamedGroups ? L(TS.myAdditions) : L(current.title))}>
                {(g.group || hasNamedGroups) && <h3 className="eyebrow mb-1">{g.group ?? L(TS.myAdditions)}</h3>}
                <ul className="divide-y divide-line">
                  {g.items.map((it) => (
                    <li key={it.id} className="flex items-center gap-1">
                      <label className="flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-3 py-2">
                        <input type="checkbox" className="size-5 shrink-0" checked={it.done} onChange={() => toggle(it.id)} />
                        <span className={cx('min-w-0 flex-1 transition-colors', it.done && 'text-muted line-through decoration-gold/70')}>{it.text}</span>
                      </label>
                      <IconButton
                        label={`${L(TS.deleteItem)}: ${it.text}`}
                        onClick={() => del(it.id)}
                        className="size-11 text-muted opacity-70 hover:text-danger hover:opacity-100 [&>svg]:size-[18px]"
                      >
                        <Trash2 />
                      </IconButton>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        <form onSubmit={add} className="mt-4 flex gap-2 border-t border-line pt-4">
          <input
            className="field min-w-0 flex-1"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.checklists.addPlaceholder}
            aria-label={t.checklists.addItem}
            enterKeyHint="done"
          />
          <Button type="submit" disabled={!text.trim()} className="px-4">
            <Plus aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{t.checklists.addItem}</span>
          </Button>
        </form>
      </Card>

      {defaultForCurrent && (
        <Button variant="ghost" block onClick={restore} className="text-muted">
          <RotateCcw aria-hidden="true" />
          {t.checklists.resetDefaults}
        </Button>
      )}
    </div>
  );
}
