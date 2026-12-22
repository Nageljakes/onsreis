import { useMemo, useState } from 'react';
import {
  Backpack,
  ChevronDown,
  ClipboardList,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Siren,
} from 'lucide-react';
import { Badge, Chip, PageHeading, cx } from '../../components/ui';
import { FACILITIES, mapsHref, telHref, whatsappHref, type Facility, type FacilityCategory, type Phone as FacilityPhone } from '../../data/facilities';
import { useSettings } from '../../state/SettingsContext';
import type { L10n } from '../../types';
import { CareTeam } from './CareTeam';

type Filter = 'all' | FacilityCategory;
const CATEGORIES: FacilityCategory[] = ['clinic', 'hospital', 'private', 'national'];
const PACK_KEY = 'sunbloom-care-pack-open';

const S = {
  anyMobile: { en: 'From any mobile', af: 'Van enige selfoon' },
  ambulance: { en: 'Ambulance', af: 'Ambulans' },
  filterLabel: { en: 'Filter facilities', af: 'Filtreer fasiliteite' },
} satisfies Record<string, L10n>;

/** Shared look for call / WhatsApp / directions actions. */
const ACTION =
  'inline-flex min-h-11 max-w-full items-center gap-2 rounded-full px-4 py-2 text-left text-sm font-bold transition active:scale-[0.97] [&>svg]:size-4 [&>svg]:shrink-0';

function normalise(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

function readPackOpen(): boolean {
  try {
    return localStorage.getItem(PACK_KEY) !== '0';
  } catch {
    return true;
  }
}

export function Care() {
  const { t, L } = useSettings();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [packOpen] = useState(readPackOpen);

  const filterLabel = (f: Filter) => t.care.filters[f];

  const groups = useMemo(() => {
    const q = normalise(query.trim());
    const matches = (f: Facility) => {
      if (filter !== 'all' && f.category !== filter) return false;
      if (!q) return true;
      const hay = [f.name, f.region, f.address, f.note?.en, f.note?.af].filter(Boolean).join(' ');
      return normalise(hay).includes(q);
    };
    return CATEGORIES.map((category) => ({ category, items: FACILITIES.filter((f) => f.category === category && matches(f)) })).filter(
      (g) => g.items.length > 0,
    );
  }, [query, filter]);

  return (
    <div className="animate-rise space-y-5">
      <PageHeading title={t.care.title} />

      {/* Emergency quick row */}
      <section aria-labelledby="care-emergency" className="rounded-2xl border border-line bg-danger-soft p-3">
        <h2 id="care-emergency" className="mb-2 flex items-center gap-2 px-1 font-sans text-sm font-extrabold tracking-wide text-danger uppercase">
          <Siren aria-hidden="true" className="size-4" />
          {t.care.emergency}
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {[
            { num: '112', sub: S.anyMobile },
            { num: '10177', sub: S.ambulance },
          ].map(({ num, sub }) => (
            <EmergencyLink key={num} num={num} sub={sub} />
          ))}
        </div>
      </section>

      {/* Booking-visit packing banner */}
      <details
        open={packOpen}
        onToggle={(e) => {
          try {
            localStorage.setItem(PACK_KEY, e.currentTarget.open ? '1' : '0');
          } catch {
            /* storage blocked — preference just won't persist */
          }
        }}
        className="group card linen overflow-hidden border-gold"
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 p-4 select-none [&::-webkit-details-marker]:hidden">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold-bright text-on-gold">
            <Backpack aria-hidden="true" className="size-5" />
          </span>
          <span className="min-w-0 flex-1 font-display text-lg leading-snug font-semibold">{t.care.packTitle}</span>
          <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="border-t border-line px-4 pt-3 pb-4">
          <p className="text-muted">{t.care.packIntro}</p>
          <ul className="mt-3 space-y-2">
            {t.care.packItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <ClipboardList aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-sage" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </details>

      {/* Search + filters */}
      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">{t.care.search}</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.care.search}
            enterKeyHint="search"
            autoComplete="off"
            className="field pl-11"
          />
        </label>
        <div
          role="group"
          aria-label={L(S.filterLabel)}
          className="-mx-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {(['all', ...CATEGORIES] as Filter[]).map((f) => (
            <Chip key={f} active={filter === f} onClick={() => setFilter(f)} className="whitespace-nowrap">
              {filterLabel(f)}
            </Chip>
          ))}
        </div>
        <p className="flex items-start gap-2 text-sm text-muted">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{t.care.hoursNote}</span>
        </p>
      </div>

      {/* Facilities */}
      {groups.length === 0 ? (
        <p className="card p-6 text-center text-muted" role="status">
          {t.care.noResults}
        </p>
      ) : (
        groups.map((g) => (
          <section key={g.category} aria-labelledby={`care-${g.category}`} className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 id={`care-${g.category}`} className="text-xl font-semibold">
                {filterLabel(g.category)}
              </h2>
              <Badge tone="muted">{g.items.length}</Badge>
            </div>
            <ul className="space-y-3">
              {g.items.map((f) => (
                <li key={f.id}>
                  <FacilityCard facility={f} />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}

      <CareTeam />
    </div>
  );
}

function EmergencyLink({ num, sub }: { num: string; sub: L10n }) {
  const { t, L } = useSettings();
  return (
    <a
      href={telHref(num)}
      className="flex min-h-14 items-center gap-2.5 rounded-2xl border border-line bg-card px-3 py-2 text-danger shadow-soft transition active:scale-[0.98]"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-danger-soft">
        <Phone aria-hidden="true" className="size-[18px]" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="sr-only">
          {t.care.emergency}, {t.common.call}{' '}
        </span>
        <span className="block text-xl font-extrabold tabular">{num}</span>
        <span className="block text-xs font-semibold">{L(sub)}</span>
      </span>
    </a>
  );
}

function FacilityCard({ facility: f }: { facility: Facility }) {
  const { t, L } = useSettings();
  return (
    <article className="card linen p-4">
      <h3 className="text-lg leading-snug font-semibold">{f.name}</h3>
      {f.region && (
        <div className="mt-1.5">
          <Badge tone="sage">{f.region}</Badge>
        </div>
      )}
      <div className="mt-2 space-y-1.5 text-sm">
        {f.address && (
          <p className="flex items-start gap-2 text-ink">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
            <span className="min-w-0">{f.address}</span>
          </p>
        )}
        {f.hours && (
          <p className="flex items-start gap-2 text-ink">
            <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
            <span className="min-w-0">
              <span className="font-semibold text-muted">{t.care.typicalHours}: </span>
              {L(f.hours)}
            </span>
          </p>
        )}
        {f.note && <p className="text-muted">{L(f.note)}</p>}
      </div>
      {(f.phones.length > 0 || f.address) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {f.phones.map((p) => (
            <PhoneAction key={`${p.kind ?? 'tel'}-${p.label}`} phone={p} />
          ))}
          {f.address && (
            <a href={mapsHref(f)} target="_blank" rel="noopener" className={cx(ACTION, 'bg-sage-soft text-sage')}>
              <Navigation aria-hidden="true" />
              <span>{t.common.directions}</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function PhoneAction({ phone }: { phone: FacilityPhone }) {
  const { t, L } = useSettings();
  const kind = phone.kind ?? 'tel';
  const note = phone.note ? L(phone.note) : undefined;

  if (kind === 'whatsapp') {
    return (
      <a href={whatsappHref(phone.label)} target="_blank" rel="noopener" className={cx(ACTION, 'btn-emerald')}>
        <MessageCircle aria-hidden="true" />
        <ActionText main={t.care.whatsapp} sub={[phone.label, note].filter(Boolean).join(' · ')} />
      </a>
    );
  }

  return (
    <a href={telHref(phone.label)} className={cx(ACTION, 'border border-line bg-card-2 text-ink')}>
      <Phone aria-hidden="true" className="text-gold" />
      {kind === 'tel' && <span className="sr-only">{t.common.call} </span>}
      <ActionText main={kind === 'ussd' ? `${t.care.ussd} ${phone.label}` : phone.label} sub={note} />
    </a>
  );
}

function ActionText({ main, sub }: { main: string; sub?: string }) {
  return (
    <span className="min-w-0 leading-tight">
      <span className="block tabular [overflow-wrap:anywhere]">{main}</span>
      {sub && <span className="block text-xs font-semibold opacity-80">{sub}</span>}
    </span>
  );
}
