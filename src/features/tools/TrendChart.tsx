import { useId } from 'react';
import { fmtDate } from '../../lib/format';

export interface ChartSeries {
  label: string;
  /** CSS colour, e.g. `var(--c-gold)`. */
  color: string;
  points: { x: number; y: number }[];
}

export interface RefLine {
  y: number;
  color: string;
}

const W = 320;
const H = 176;
const PAD = { l: 34, r: 12, t: 12, b: 26 };

/** Pick ~4 "nice" tick values spanning [min, max]. */
function niceTicks(min: number, max: number, count = 4): number[] {
  const span = max - min || 1;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= end + step / 1000; v += step) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

/** Hand-rolled responsive SVG line chart (scales with its container, never overflows). */
export function TrendChart({
  series,
  refLines = [],
  locale,
  ariaLabel,
  decimals = 0,
}: {
  series: ChartSeries[];
  refLines?: RefLine[];
  locale: string;
  ariaLabel: string;
  decimals?: number;
}) {
  const clipId = `clip${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const all = series.flatMap((s) => s.points);
  if (all.length === 0) return null;

  const xs = all.map((p) => p.x);
  const ys = [...all.map((p) => p.y), ...refLines.map((r) => r.y)];
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const rawMin = Math.min(...ys);
  const rawMax = Math.max(...ys);
  const pad = Math.max((rawMax - rawMin) * 0.12, decimals ? 0.5 : 4);
  const ticks = niceTicks(rawMin - pad, rawMax + pad);
  const yMin = ticks[0];
  const yMax = ticks[ticks.length - 1];

  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const sx = (x: number) => (xMax === xMin ? PAD.l + iw / 2 : PAD.l + ((x - xMin) / (xMax - xMin)) * iw);
  const sy = (y: number) => PAD.t + ih - ((y - yMin) / (yMax - yMin || 1)) * ih;

  const dateOpts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  const sameDay = new Date(xMin).toDateString() === new Date(xMax).toDateString();

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={ariaLabel} className="block h-auto w-full overflow-visible">
        <defs>
          <clipPath id={clipId}>
            <rect x={PAD.l - 6} y={PAD.t - 6} width={iw + 12} height={ih + 12} />
          </clipPath>
        </defs>

        {/* Gridlines + y labels */}
        {ticks.map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} stroke="var(--c-line)" strokeWidth={1} />
            <text x={PAD.l - 6} y={sy(v)} dy="0.35em" textAnchor="end" fontSize={10.5} fill="var(--c-muted)" className="tabular">
              {v.toFixed(decimals && v % 1 !== 0 ? decimals : 0)}
            </text>
          </g>
        ))}

        {/* Reference lines */}
        {refLines.map((r) => (
          <line
            key={r.y}
            x1={PAD.l}
            x2={W - PAD.r}
            y1={sy(r.y)}
            y2={sy(r.y)}
            stroke={r.color}
            strokeWidth={1.25}
            strokeDasharray="5 4"
            opacity={0.85}
          />
        ))}

        {/* Series */}
        <g clipPath={`url(#${clipId})`}>
          {series.map((s) => {
            const pts = [...s.points].sort((a, b) => a.x - b.x);
            const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ');
            return (
              <g key={s.label}>
                {pts.length > 1 && <path d={d} fill="none" stroke={s.color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />}
                {pts.map((p, i) => (
                  <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3.6} fill="var(--c-canvas)" stroke={s.color} strokeWidth={2.2} />
                ))}
              </g>
            );
          })}
        </g>

        {/* X labels (first / last) */}
        <text x={sx(xMin)} y={H - 6} textAnchor={xMax === xMin ? 'middle' : 'start'} fontSize={10.5} fill="var(--c-muted)">
          {fmtDate(new Date(xMin), locale, dateOpts)}
        </text>
        {xMax !== xMin && !sameDay && (
          <text x={sx(xMax)} y={H - 6} textAnchor="end" fontSize={10.5} fill="var(--c-muted)">
            {fmtDate(new Date(xMax), locale, dateOpts)}
          </text>
        )}
      </svg>

      {series.length > 1 && (
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-hidden="true">
          {series.map((s) => (
            <li key={s.label} className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1 w-4 rounded-full" style={{ background: s.color }} />
              {s.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
