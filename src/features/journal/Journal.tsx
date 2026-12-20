import { useMemo, useState } from 'react';
import { BookHeart, Images, PenLine } from 'lucide-react';
import { Button, EmptyState, PageHeading, Segmented } from '../../components/ui';
import { byDateDesc, useCollection } from '../../db/hooks';
import type { Tab } from '../../lib/router';
import { useSettings } from '../../state/SettingsContext';
import type { JournalEntry, Photo } from '../../types';
import { EntryCard } from './EntryCard';
import { EntryEditor } from './EntryEditor';
import { Gallery } from './Gallery';

type View = 'entries' | 'gallery';

export function Journal({ sub, navigate }: { sub?: string; navigate: (tab: Tab, sub?: string) => void }) {
  const { t } = useSettings();
  const view: View = sub === 'gallery' ? 'gallery' : 'entries';

  return (
    <div className="animate-rise">
      <PageHeading title={t.journal.title} />
      <Segmented<View>
        label={t.journal.title}
        value={view}
        onChange={(v) => (v === 'gallery' ? navigate('journal', 'gallery') : navigate('journal'))}
        options={[
          {
            value: 'entries',
            label: (
              <span className="inline-flex items-center gap-1.5">
                <BookHeart aria-hidden="true" className="size-4" />
                {t.journal.entries}
              </span>
            ),
          },
          {
            value: 'gallery',
            label: (
              <span className="inline-flex items-center gap-1.5">
                <Images aria-hidden="true" className="size-4" />
                {t.journal.gallery}
              </span>
            ),
          },
        ]}
        className="mb-4"
      />
      {view === 'entries' ? <Entries /> : <Gallery />}
    </div>
  );
}

function Entries() {
  const { t } = useSettings();
  const { items: entries, loading } = useCollection('journal', byDateDesc);
  const { items: photos } = useCollection('photos');
  const photosById = useMemo(() => new Map(photos.map((p) => [p.id, p])), [photos]);
  const [editing, setEditing] = useState<{ key: string; entry?: JournalEntry } | null>(null);

  const openNew = () => setEditing({ key: `new-${Date.now()}` });

  return (
    <div className="space-y-4">
      <Button block onClick={openNew}>
        <PenLine aria-hidden="true" />
        {t.journal.newEntry}
      </Button>

      {!loading && entries.length === 0 && (
        <div className="card linen">
          <EmptyState>{t.journal.emptyEntries}</EmptyState>
        </div>
      )}

      <ul className="space-y-3">
        {entries.map((e) => (
          <li key={e.id}>
            <EntryCard
              entry={e}
              photos={e.photoIds.map((id) => photosById.get(id)).filter((p): p is Photo => !!p)}
              onOpen={() => setEditing({ key: e.id, entry: e })}
            />
          </li>
        ))}
      </ul>

      {editing && <EntryEditor key={editing.key} entry={editing.entry} photosById={photosById} onDone={() => setEditing(null)} />}
    </div>
  );
}
