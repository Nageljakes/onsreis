import { useDeferredValue, useMemo, useState } from 'react';
import { AlertTriangle, Ban, CheckCircle2, ExternalLink, Info, Search, Sparkles } from 'lucide-react';
import { Chip, cx } from '../../../components/ui';
import { useSettings } from '../../../state/SettingsContext';
import { CAN_I_ITEMS, SOURCES, type CanICategory, type CanIItem, type Verdict } from '../../../data/canIData';
import { CaffeineCounter } from './CaffeineCounter';
import { C } from './strings';

type Filter = 'all' | CanICategory;
const CATEGORIES: CanICategory[] = ['food', 'fish', 'drinks', 'pharmacy', 'lifestyle'];
const CAT_EMOJI: Record<CanICategory, string> = { food: '🍖', fish: '🐟', drinks: '☕', pharmacy: '💊', lifestyle: '🌻' };

/** Lower-case and strip diacritics so "droëwors" matches "droewors" and "pâté" matches "pate". */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '');

const VERDICT_STYLE: Record<Verdict, { badge: string; edge: string; icon: typeof CheckCircle2 }> = {
  ok: { badge: 'bg-sage-soft text-sage', edge: 'border-l-sage', icon: CheckCircle2 },
  care: { badge: 'bg-gold-soft text-ink', edge: 'border-l-gold', icon: AlertTriangle },
  avoid: { badge: 'bg-danger-soft text-danger', edge: 'border-l-danger', icon: Ban },
};

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const { L } = useSettings();
  const s = VERDICT_STYLE[verdict];
  const Icon = s.icon;
  return (
    <span className={cx('inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap', s.badge)}>
      <Icon className="size-3.5" aria-hidden="true" />
      {L(C[verdict])}
    </span>
  );
}

function ItemCard({ item }: { item: CanIItem }) {
  const { L } = useSettings();
  const src = SOURCES[item.source];
  return (
    <article className={cx('card linen border-l-4 p-4', VERDICT_STYLE[item.verdict].edge)}>
      <div className="flex items-start gap-3">
        <span className="text-2xl leading-none" aria-hidden="true">
          {item.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <h3 className="min-w-0 font-display text-[1.05rem] font-semibold leading-tight">{L(item.name)}</h3>
            <VerdictBadge verdict={item.verdict} />
          </div>
          <p className="mt-1.5 text-[0.95rem] leading-snug">{L(item.why)}</p>
          {item.swap && (
            <p className="mt-2 flex gap-1.5 rounded-xl bg-card-2 px-3 py-2 text-sm leading-snug">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                <strong>{L(C.try)}:</strong> {L(item.swap)}
              </span>
            </p>
          )}
          <a
            href={src.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-muted underline decoration-line underline-offset-2 hover:text-ink"
          >
            {L(C.source)}: {src.label}
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function AskGuide() {
  const { L, lang } = useSettings();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [cafOpen, setCafOpen] = useState(false);
  const q = useDeferredValue(norm(query.trim()));

  const results = useMemo(() => {
    const pool = CAN_I_ITEMS.filter((it) => filter === 'all' || it.category === filter);
    if (!q) return pool;
    const scored: { it: CanIItem; score: number }[] = [];
    for (const it of pool) {
      const name = norm(it.name[lang] ?? it.name.en);
      const other = norm(lang === 'af' ? it.name.en : it.name.af);
      const aliases = it.aliases.map(norm);
      let score = 0;
      if (name.startsWith(q) || aliases.some((a) => a.startsWith(q))) score = 3;
      else if (name.includes(q) || other.includes(q) || aliases.some((a) => a.includes(q))) score = 2;
      else if (norm(it.why.en).includes(q) || norm(it.why.af).includes(q)) score = 1;
      if (score) scored.push({ it, score });
    }
    return scored.sort((a, b) => b.score - a.score).map((s) => s.it);
  }, [q, filter, lang]);

  const choose = (f: Filter) => {
    setFilter(f);
    if (f === 'drinks') setCafOpen(true);
  };

  const counts = useMemo(() => {
    const c = { ok: 0, care: 0, avoid: 0 };
    for (const r of results) c[r.verdict]++;
    return c;
  }, [results]);

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">{L(C.searchLabel)}</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={L(C.search)}
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="field pl-11"
          />
        </label>
        <div
          role="group"
          aria-label={L(C.filterLabel)}
          className="-mx-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <Chip active={filter === 'all'} onClick={() => choose('all')} className="whitespace-nowrap">
            {L(C.all)}
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c} active={filter === c} onClick={() => choose(c)} className="whitespace-nowrap">
              <span aria-hidden="true">{CAT_EMOJI[c]}</span>
              {L(C[c])}
            </Chip>
          ))}
        </div>
      </div>

      {(filter === 'all' || filter === 'drinks') && <CaffeineCounter open={cafOpen} onToggle={setCafOpen} />}

      {filter === 'pharmacy' && (
        <p className="flex gap-2 rounded-2xl border border-gold/50 bg-gold-soft p-3 text-sm leading-snug">
          <Info className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
          <span>{L(C.pharmacyNote)}</span>
        </p>
      )}

      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted" role="status">
        <span className="tabular font-bold text-ink">{results.length}</span>
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="size-3.5 text-sage" aria-hidden="true" />
          {counts.ok} {L(C.ok).toLowerCase()}
        </span>
        <span className="inline-flex items-center gap-1">
          <AlertTriangle className="size-3.5 text-gold" aria-hidden="true" />
          {counts.care} {L(C.care).toLowerCase()}
        </span>
        <span className="inline-flex items-center gap-1">
          <Ban className="size-3.5 text-danger" aria-hidden="true" />
          {counts.avoid} {L(C.avoid).toLowerCase()}
        </span>
      </p>

      {results.length === 0 ? (
        <p className="card p-6 text-center text-muted">{L(C.noResults)}</p>
      ) : (
        <ul className="space-y-3">
          {results.map((it) => (
            <li key={it.id}>
              <ItemCard item={it} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
