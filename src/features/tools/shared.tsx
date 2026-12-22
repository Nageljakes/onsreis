import { useEffect, useState, type ReactNode } from 'react';
import { AlertTriangle, Info, Phone } from 'lucide-react';
import { cx } from '../../components/ui';
import { useSettings } from '../../state/SettingsContext';
import type { L10n } from '../../types';

/** Extra bilingual strings used across the Tools tab (not in the shared dictionary). */
export const TS = {
  call112: { en: 'Call 112', af: 'Bel 112' },
  call10177: { en: 'Ambulance 10177', af: 'Ambulans 10177' },
  emergencyNumbers: { en: 'Emergency numbers', af: 'Noodnommers' },
  lastHour: { en: 'Last hour', af: 'Laaste uur' },
  contractions: { en: 'Contractions', af: 'Kontraksies' },
  checkValue: { en: 'Please check this value', af: 'Kontroleer asseblief hierdie waarde' },
  weeks: { en: 'weeks', af: 'weke' },
  attended: { en: 'Attended', af: 'Bygewoon' },
  editAppt: { en: 'Edit appointment', af: 'Wysig afspraak' },
  discardConfirm: { en: 'Discard this session?', af: 'Gooi hierdie sessie weg?' },
  sessionSaved: { en: 'Session saved', af: 'Sessie gestoor' },
  savePrompt: { en: 'Save this session to your history?', af: 'Stoor hierdie sessie in jou geskiedenis?' },
  myAdditions: { en: 'My additions', af: 'My byvoegings' },
  clearConfirm: { en: 'Delete all logged contractions?', af: 'Skrap alle aangetekende kontraksies?' },
  deleteItem: { en: 'Delete item', af: 'Skrap item' },
  deleteRow: { en: 'Delete contraction', af: 'Skrap kontraksie' },
  deleteSession: { en: 'Delete session', af: 'Skrap sessie' },
  deleteEntry: { en: 'Delete entry', af: 'Skrap inskrywing' },
  deleteQuestion: { en: 'Delete question', af: 'Skrap vraag' },
  deleteAppt: { en: 'Delete appointment', af: 'Skrap afspraak' },
  historyTable: { en: 'Contraction history', af: 'Kontraksiegeskiedenis' },
  chooseChecklist: { en: 'Choose a checklist', af: 'Kies ’n kontrolelys' },
  apptView: { en: 'Show appointments', af: 'Wys afsprake' },
  noPast: { en: 'No past appointments.', af: 'Geen vorige afsprake nie.' },
  noQuestions: {
    en: 'Jot down anything you want to ask at your next visit.',
    af: 'Skryf enigiets neer wat jy by jou volgende besoek wil vra.',
  },
  noVitals: { en: 'No logs yet — your first entry will appear here.', af: 'Nog geen inskrywings nie — jou eerste een sal hier verskyn.' },
  noKicks: { en: 'Your saved sessions will appear here.', af: 'Jou gestoorde sessies sal hier verskyn.' },
  kicksN: { en: 'movements', af: 'bewegings' },
  latest: { en: 'Latest', af: 'Jongste' },
  systolicLine: { en: 'Systolic', af: 'Sistolies' },
  diastolicLine: { en: 'Diastolic', af: 'Diastolies' },
  inProgress: { en: 'Contraction in progress', af: 'Kontraksie aan die gang' },
} satisfies Record<string, L10n>;

/** Re-renders every `ms` while `active`, returning the current epoch ms. */
export function useNow(active: boolean, ms = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), ms);
    const onVisible = () => setNow(Date.now());
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [active, ms]);
  return now;
}

export function EmergencyLinks({ tone = 'danger' }: { tone?: 'danger' | 'gold' }) {
  const { L } = useSettings();
  const cls = cx(
    'inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition active:scale-[0.97] [&>svg]:size-4',
    tone === 'danger' ? 'bg-danger text-white shadow-[0_8px_18px_-6px_rgb(190_18_60/0.4)]' : 'bg-ink text-canvas',
  );
  return (
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={L(TS.emergencyNumbers)}>
      <a href="tel:112" className={cls}>
        <Phone aria-hidden="true" />
        {L(TS.call112)}
      </a>
      <a href="tel:10177" className={cls}>
        <Phone aria-hidden="true" />
        {L(TS.call10177)}
      </a>
    </div>
  );
}

type Tone = 'danger' | 'gold' | 'sage' | 'info';

const TONES: Record<Tone, string> = {
  danger: 'border-danger/30 bg-danger-soft text-danger',
  gold: 'border-gold/30 bg-gold-soft text-ink',
  sage: 'border-emerald/30 bg-sage-soft text-ink',
  info: 'border-line bg-card text-ink shadow-[var(--shadow-pill)]',
};

export function Banner({
  tone,
  children,
  icon,
  role,
  className,
}: {
  tone: Tone;
  children: ReactNode;
  icon?: ReactNode;
  role?: 'alert' | 'status';
  className?: string;
}) {
  return (
    <div role={role} className={cx('flex gap-3 rounded-[24px] border p-4 text-[0.95rem] leading-snug', TONES[tone], className)}>
      <span className={cx('mt-0.5 shrink-0 [&>svg]:size-5', tone === 'sage' ? 'text-emerald' : tone === 'gold' ? 'text-gold' : tone === 'info' ? 'text-gold' : '')}>
        {icon ?? (tone === 'danger' || tone === 'gold' ? <AlertTriangle aria-hidden="true" /> : <Info aria-hidden="true" />)}
      </span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
