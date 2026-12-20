import { useState } from 'react';
import { HeartHandshake, Pencil, Phone, Save, Trash2, UserPlus } from 'lucide-react';
import { Button, Card, CardTitle, Chip, EmptyState, IconButton, Sheet } from '../../components/ui';
import { telHref } from '../../data/facilities';
import { put, remove, uid } from '../../db/db';
import { useCollection } from '../../db/hooks';
import { useSettings } from '../../state/SettingsContext';
import type { Contact, L10n } from '../../types';

const ROLE_SUGGESTIONS: L10n[] = [
  { en: 'Midwife', af: 'Vroedvrou' },
  { en: 'Clinic sister', af: 'Kliniek-suster' },
  { en: 'GP', af: 'Huisdokter' },
  { en: 'OB-GYN', af: 'Ginekoloog' },
];

const S = {
  editContact: { en: 'Edit contact', af: 'Wysig kontak' },
} satisfies Record<string, L10n>;

const byName = (a: Contact, b: Contact) => a.name.localeCompare(b.name);

/** "My care team": personal contacts with one-tap calling. */
export function CareTeam() {
  const { t } = useSettings();
  const { items, loading } = useCollection('contacts', byName);
  const [editing, setEditing] = useState<{ key: string; contact?: Contact } | null>(null);

  const del = async (c: Contact) => {
    if (confirm(t.common.confirmDelete)) await remove('contacts', c.id);
  };

  return (
    <Card>
      <CardTitle
        icon={<HeartHandshake />}
        action={
          <IconButton label={t.care.addContact} onClick={() => setEditing({ key: `new-${Date.now()}` })} className="bg-gold-soft">
            <UserPlus />
          </IconButton>
        }
      >
        {t.care.myContacts}
      </CardTitle>

      {!loading && items.length === 0 ? (
        <EmptyState
          action={
            <Button variant="secondary" onClick={() => setEditing({ key: `new-${Date.now()}` })}>
              <UserPlus aria-hidden="true" />
              {t.care.addContact}
            </Button>
          }
        >
          {t.care.noContacts}
        </EmptyState>
      ) : (
        <ul className="divide-y divide-line">
          {items.map((c) => (
            <li key={c.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft font-display text-lg font-semibold text-sage"
                >
                  {c.name.trim().charAt(0).toUpperCase() || '·'}
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <p className="font-bold leading-snug">{c.name}</p>
                  {c.role && <p className="text-sm text-muted">{c.role}</p>}
                  {c.notes && <p className="mt-1 text-sm whitespace-pre-line text-muted">{c.notes}</p>}
                </div>
                <IconButton label={`${t.common.edit}: ${c.name}`} onClick={() => setEditing({ key: c.id, contact: c })}>
                  <Pencil />
                </IconButton>
                <IconButton label={`${t.common.delete}: ${c.name}`} onClick={() => del(c)} className="text-danger">
                  <Trash2 />
                </IconButton>
              </div>
              {c.phone && (
                <a
                  href={telHref(c.phone)}
                  className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gold-bright px-4 font-bold text-on-gold shadow-soft transition active:scale-[0.98]"
                >
                  <Phone aria-hidden="true" className="size-5 shrink-0" />
                  <span>
                    {t.common.call} <span className="tabular">{c.phone}</span>
                  </span>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      {editing && <ContactSheet key={editing.key} contact={editing.contact} onClose={() => setEditing(null)} />}
    </Card>
  );
}

function ContactSheet({ contact, onClose }: { contact?: Contact; onClose: () => void }) {
  const { t, L } = useSettings();
  const [name, setName] = useState(contact?.name ?? '');
  const [role, setRole] = useState(contact?.role ?? '');
  const [phone, setPhone] = useState(contact?.phone ?? '');
  const [notes, setNotes] = useState(contact?.notes ?? '');
  const [saving, setSaving] = useState(false);

  const canSave = name.trim().length > 0 && !saving;

  const save = async () => {
    if (!canSave) return;
    setSaving(true);
    const record: Contact = {
      id: contact?.id ?? uid(),
      name: name.trim(),
      role: role.trim(),
      ...(phone.trim() ? { phone: phone.trim() } : {}),
      ...(notes.trim() ? { notes: notes.trim() } : {}),
    };
    await put('contacts', record);
    onClose();
  };

  return (
    <Sheet
      open
      onClose={onClose}
      title={contact ? L(S.editContact) : t.care.addContact}
      footer={
        <Button block onClick={save} disabled={!canSave}>
          <Save aria-hidden="true" />
          {t.common.save}
        </Button>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
      >
        <label className="block">
          <span className="label">{t.care.contactName}</span>
          <input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" autoCapitalize="words" enterKeyHint="next" required />
        </label>

        <div>
          <label className="block">
            <span className="label">{t.care.contactRole}</span>
            <input
              className="field"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder={t.care.contactRolePlaceholder}
              autoCapitalize="sentences"
              enterKeyHint="next"
            />
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {ROLE_SUGGESTIONS.map((r) => {
              const label = L(r);
              return (
                <Chip key={r.en} active={role === label} onClick={() => setRole(label)}>
                  {label}
                </Chip>
              );
            })}
          </div>
        </div>

        <label className="block">
          <span className="label">{t.care.contactPhone}</span>
          <input
            className="field tabular"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="012 345 6789"
            enterKeyHint="next"
          />
        </label>

        <label className="block">
          <span className="label">
            {t.common.notes} <span className="font-normal">({t.common.optional})</span>
          </span>
          <textarea className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} autoCapitalize="sentences" />
        </label>

        {/* Lets the keyboard's Go/Return key submit the form. */}
        <button type="submit" hidden aria-hidden="true" tabIndex={-1} />
      </form>
    </Sheet>
  );
}
