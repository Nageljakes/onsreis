import { useSettings } from '../../state/SettingsContext';
import { useCollection } from '../../db/hooks';
import { getStatus } from '../../lib/pregnancy';
import { fmtClock, fmtDate, fmtDateTime } from '../../lib/format';
import { MILESTONES } from '../../data/content';
import { SunflowerMark } from '../../components/art/GrowingSunflower';
import type { SymptomId } from '../../types';

/**
 * Clinic / Doctor Summary Sheet. Hidden on screen; it is the only thing visible under
 * `@media print` (see index.css), so "Print summary" in Settings yields a clean A4 page or PDF.
 */
export function PrintSummary() {
  const { settings, t, L, locale } = useSettings();
  const status = getStatus(settings);
  const vitals = useCollection('vitals', (a, b) => b.at.localeCompare(a.at)).items.slice(0, 10);
  const kicks = useCollection('kicks', (a, b) => b.startedAt.localeCompare(a.startedAt)).items.slice(0, 6);
  const contractions = useCollection('contractions', (a, b) => b.start - a.start).items.slice(0, 10);
  const appts = useCollection('appointments', (a, b) => a.at.localeCompare(b.at)).items;
  const questions = useCollection('questions').items.filter((q) => !q.done);
  const milestoneState = useCollection('milestones').items;
  const contacts = useCollection('contacts').items;

  const doneMilestones = MILESTONES.filter((m) => milestoneState.find((s) => s.id === m.id)?.done);
  const now = new Date();
  const upcoming = appts.filter((a) => !a.done && new Date(a.at) >= new Date(now.getTime() - 86_400_000)).slice(0, 6);
  const sym = (s: SymptomId[]) => s.map((x) => t.symptoms[x]).join(', ');
  const none = <p>{t.print.none}</p>;

  return (
    <div className="print-sheet print-only" aria-hidden="true">
      <header style={{ display: 'flex', alignItems: 'center', gap: '10pt', marginBottom: '8pt' }}>
        <SunflowerMark className="size-12" />
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontWeight: 700 }}>
            {t.print.title} — {settings.name}
          </h1>
          <p style={{ margin: 0 }}>
            {t.print.generated}: {fmtDateTime(now, locale)} · Sunbloom
          </p>
        </div>
      </header>

      <section>
        <table>
          <tbody>
            <tr>
              <th>{t.print.patient}</th>
              <td>{settings.name}</td>
              <th>{t.print.ga}</th>
              <td>{status ? t.common.weekDay(status.week, status.day) : t.print.none}</td>
            </tr>
            <tr>
              <th>{t.print.lmp}</th>
              <td>{status ? fmtDate(status.lmp, locale) : t.print.none}</td>
              <th>{t.print.edd}</th>
              <td>
                {status ? fmtDate(status.edd, locale) : t.print.none}
                {status && ` (${settings.datingMethod === 'lmp' ? 'LMP' : 'sonar / clinic'})`}
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>{t.print.latestVitals}</h2>
        {vitals.length ? (
          <table>
            <thead>
              <tr>
                <th>{t.print.date}</th>
                <th>{t.print.bp}</th>
                <th>{t.print.weight}</th>
                <th>{t.print.symptoms}</th>
              </tr>
            </thead>
            <tbody>
              {vitals.map((v) => (
                <tr key={v.id}>
                  <td>{fmtDateTime(v.at, locale)}</td>
                  <td>{v.systolic && v.diastolic ? `${v.systolic}/${v.diastolic}` : '—'}</td>
                  <td>{v.weightKg ? `${v.weightKg} kg` : '—'}</td>
                  <td>
                    {sym(v.symptoms) || '—'}
                    {v.notes ? ` · ${v.notes}` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          none
        )}
      </section>

      <section>
        <h2>{t.print.kicks}</h2>
        {kicks.length ? (
          <table>
            <tbody>
              {kicks.map((k) => (
                <tr key={k.id}>
                  <td>{fmtDateTime(k.startedAt, locale)}</td>
                  <td>
                    {k.kicks} {t.kicks.count.toLowerCase()} · {fmtClock(k.durationSec)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          none
        )}
      </section>

      {contractions.length > 0 && (
        <section>
          <h2>{t.print.contractions}</h2>
          <table>
            <thead>
              <tr>
                <th>{t.contractions.started}</th>
                <th>{t.contractions.duration}</th>
                <th>{t.contractions.frequency}</th>
              </tr>
            </thead>
            <tbody>
              {contractions.map((c, i) => {
                const prev = contractions[i + 1];
                return (
                  <tr key={c.id}>
                    <td>{fmtDateTime(c.start, locale)}</td>
                    <td>{fmtClock((c.end - c.start) / 1000)}</td>
                    <td>{prev ? fmtClock((c.start - prev.start) / 1000) : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      )}

      <section>
        <h2>{t.print.appointments}</h2>
        {upcoming.length ? (
          <ul>
            {upcoming.map((a) => (
              <li key={a.id}>
                {fmtDateTime(a.at, locale)} — {a.title}
                {a.place ? ` (${a.place})` : ''}
              </li>
            ))}
          </ul>
        ) : (
          none
        )}
      </section>

      <section>
        <h2>{t.print.questions}</h2>
        {questions.length ? (
          <ol>
            {questions.map((q) => (
              <li key={q.id}>{q.text}</li>
            ))}
          </ol>
        ) : (
          none
        )}
      </section>

      <section>
        <h2>{t.print.milestones}</h2>
        {doneMilestones.length ? (
          <ul>
            {doneMilestones.map((m) => {
              const s = milestoneState.find((x) => x.id === m.id);
              return (
                <li key={m.id}>
                  {L(m.title)}
                  {s?.date ? ` — ${fmtDate(s.date, locale)}` : ''}
                </li>
              );
            })}
          </ul>
        ) : (
          none
        )}
      </section>

      <section>
        <h2>{t.print.contacts}</h2>
        {contacts.length ? (
          <ul>
            {contacts.map((c) => (
              <li key={c.id}>
                {c.name} ({c.role}){c.phone ? ` — ${c.phone}` : ''}
              </li>
            ))}
          </ul>
        ) : (
          none
        )}
      </section>

      <p style={{ marginTop: '12pt', fontSize: '8.5pt' }}>{t.common.disclaimer}</p>
    </div>
  );
}
