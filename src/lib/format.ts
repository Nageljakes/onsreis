import { parseISODate } from './pregnancy';

export function fmtDate(d: Date | string, locale: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }): string {
  const date = typeof d === 'string' ? (d.length === 10 ? parseISODate(d) : new Date(d)) : d;
  try {
    return new Intl.DateTimeFormat(locale, opts).format(date);
  } catch {
    return new Intl.DateTimeFormat('en-ZA', opts).format(date);
  }
}

export function fmtTime(d: Date | string | number, locale: string): string {
  const date = d instanceof Date ? d : new Date(d);
  try {
    return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
  } catch {
    return date.toTimeString().slice(0, 5);
  }
}

export function fmtDateTime(d: Date | string | number, locale: string): string {
  const date = d instanceof Date ? d : new Date(d);
  return `${fmtDate(date, locale, { day: 'numeric', month: 'short' })} · ${fmtTime(date, locale)}`;
}

/** mm:ss (or h:mm:ss) from seconds. */
export function fmtClock(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

export function fmtWeight(g: number, under1g: string): string {
  if (g <= 0) return under1g;
  if (g >= 1000) return `${(g / 1000).toFixed(g >= 10000 ? 1 : 2).replace(/\.?0+$/, '')} kg`;
  return `${g} g`;
}

export function fmtLength(cm: number): string {
  return cm < 1 ? `${Math.round(cm * 10)} mm` : `${cm.toFixed(1).replace(/\.0$/, '')} cm`;
}

/** Local datetime string suitable for <input type="datetime-local">. */
export function toLocalInputValue(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
