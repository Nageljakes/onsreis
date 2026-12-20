import { useId, type ReactElement } from 'react';

export type SunflowerStage = 'seed' | 'sprout' | 'stalk' | 'bud' | 'bloom';

export function stageForWeek(week: number): SunflowerStage {
  if (week <= 7) return 'seed';
  if (week <= 13) return 'sprout';
  if (week <= 27) return 'stalk';
  if (week <= 35) return 'bud';
  return 'bloom';
}

const RANGES: Record<SunflowerStage, [number, number]> = {
  seed: [4, 7],
  sprout: [8, 13],
  stalk: [14, 27],
  bud: [28, 35],
  bloom: [36, 40],
};

/** 0..1 progress within the current stage. */
function stageProgress(week: number, stage: SunflowerStage): number {
  const [a, b] = RANGES[stage];
  return b === a ? 1 : Math.min(1, Math.max(0, (week - a) / (b - a)));
}

const GROUND = 190;
const CX = 100;
const STEM = '#5C7A58';
const STEM_DARK = '#46613F';
const LEAF = '#6E8F68';
const LEAF_DARK = '#4E6B4A';
const GOLD = '#F2B705';
const GOLD_DEEP = '#E5A00D';
const GOLD_EDGE = '#B97C08';
const SEED_DARK = '#362B22';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const r = (n: number) => Math.round(n * 10) / 10;

function Leaf({ x, y, size, angle, flip = false }: { x: number; y: number; size: number; angle: number; flip?: boolean }) {
  const s = size;
  const d = `M 0 0 C ${r(s * 0.35)} ${r(-s * 0.42)}, ${r(s * 0.85)} ${r(-s * 0.38)}, ${r(s)} 0 C ${r(s * 0.8)} ${r(s * 0.3)}, ${r(s * 0.35)} ${r(s * 0.32)}, 0 0 Z`;
  return (
    <g transform={`translate(${r(x)} ${r(y)}) rotate(${r(flip ? 180 - angle : angle)}) ${flip ? 'scale(1 -1)' : ''}`}>
      <path d={d} fill={LEAF} stroke={LEAF_DARK} strokeWidth={1.4} strokeLinejoin="round" />
      <path d={`M 2 0 Q ${r(s * 0.5)} ${r(-s * 0.06)} ${r(s * 0.92)} 0`} stroke={LEAF_DARK} strokeOpacity={0.55} strokeWidth={1} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Petals({ cx, cy, n, inner, outer, width, fill, stroke, offset = 0 }: {
  cx: number; cy: number; n: number; inner: number; outer: number; width: number; fill: string; stroke: string; offset?: number;
}) {
  const els: ReactElement[] = [];
  for (let i = 0; i < n; i++) {
    const deg = (360 / n) * i + offset;
    const tip = cy - outer;
    const base = cy - inner;
    const mid = cy - (inner + outer) / 2;
    const d = `M ${cx} ${r(base)} C ${r(cx - width)} ${r(mid + width * 0.5)}, ${r(cx - width * 0.6)} ${r(tip + width * 0.5)}, ${cx} ${r(tip)} C ${r(cx + width * 0.6)} ${r(tip + width * 0.5)}, ${r(cx + width)} ${r(mid + width * 0.5)}, ${cx} ${r(base)} Z`;
    els.push(<path key={i} d={d} transform={`rotate(${r(deg)} ${cx} ${cy})`} fill={fill} stroke={stroke} strokeWidth={1.1} strokeLinejoin="round" />);
  }
  return <g>{els}</g>;
}

function Disc({ cx, cy, radius }: { cx: number; cy: number; radius: number }) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const count = Math.round(radius * 4);
  const dots: ReactElement[] = [];
  for (let i = 1; i < count; i++) {
    const rr = radius * 0.9 * Math.sqrt(i / count);
    const a = i * golden;
    dots.push(
      <circle key={i} cx={r(cx + rr * Math.cos(a))} cy={r(cy + rr * Math.sin(a))} r={r(0.5 + 0.9 * (rr / radius))} fill={i % 3 ? '#5A3B22' : '#8A5A2B'} />,
    );
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={radius} fill={SEED_DARK} />
      {dots}
      <ellipse cx={cx - radius * 0.3} cy={cy - radius * 0.38} rx={radius * 0.32} ry={radius * 0.16} fill="#fff" fillOpacity={0.12} transform={`rotate(-30 ${cx - radius * 0.3} ${cy - radius * 0.38})`} />
    </g>
  );
}

function Stem({ height, lean = 0 }: { height: number; lean?: number }) {
  const topX = CX + lean;
  const topY = GROUND - height;
  const d = `M ${CX} ${GROUND + 2} C ${CX - 4} ${r(GROUND - height * 0.35)}, ${r(topX + 5)} ${r(GROUND - height * 0.7)}, ${r(topX)} ${r(topY)}`;
  return (
    <g>
      <path d={d} stroke={STEM_DARK} strokeWidth={lerp(4.5, 8, Math.min(1, height / 150))} fill="none" strokeLinecap="round" />
      <path d={d} stroke={STEM} strokeWidth={lerp(2.8, 5.5, Math.min(1, height / 150))} fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Point along the stem's curve at fraction f (approximate — matches Stem's bezier). */
function stemPoint(height: number, lean: number, f: number) {
  const p0 = { x: CX, y: GROUND + 2 };
  const p1 = { x: CX - 4, y: GROUND - height * 0.35 };
  const p2 = { x: CX + lean + 5, y: GROUND - height * 0.7 };
  const p3 = { x: CX + lean, y: GROUND - height };
  const u = 1 - f;
  return {
    x: u * u * u * p0.x + 3 * u * u * f * p1.x + 3 * u * f * f * p2.x + f * f * f * p3.x,
    y: u * u * u * p0.y + 3 * u * u * f * p1.y + 3 * u * f * f * p2.y + f * f * f * p3.y,
  };
}

function Soil({ cutaway }: { cutaway: boolean }) {
  return (
    <g>
      {cutaway ? (
        <>
          <path d={`M 18 ${GROUND} Q 100 ${GROUND - 14} 182 ${GROUND} L 182 232 Q 100 240 18 232 Z`} fill="#6B4A2F" />
          <path d={`M 18 ${GROUND} Q 100 ${GROUND - 14} 182 ${GROUND}`} stroke="#4E3420" strokeWidth={2} fill="none" />
          {[
            [40, 210, 2.2], [62, 224, 1.6], [150, 206, 2], [138, 226, 1.4], [170, 218, 1.8], [30, 226, 1.3], [118, 232, 1.5],
          ].map(([x, y, rad], i) => (
            <circle key={i} cx={x} cy={y} r={rad} fill="#8A6342" />
          ))}
        </>
      ) : (
        <>
          <ellipse cx={CX} cy={GROUND + 6} rx={78} ry={14} fill="#6B4A2F" />
          <ellipse cx={CX} cy={GROUND + 2} rx={70} ry={9} fill="#7E5A3A" />
          {[[60, 193], [80, 190], [128, 192], [146, 195], [108, 189]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.6} fill="#5A3B22" />
          ))}
        </>
      )}
    </g>
  );
}

function SeedStage({ t }: { t: number }) {
  const rootLen = lerp(2, 22, t);
  return (
    <g>
      <Soil cutaway />
      {/* roots */}
      <path d={`M ${CX} 214 q -3 ${r(rootLen * 0.5)} -1 ${r(rootLen)}`} stroke="#E8D8B8" strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={t > 0.05 ? 1 : 0} />
      {t > 0.4 && <path d={`M ${CX - 1} 220 q -8 4 -12 ${r(rootLen * 0.4)}`} stroke="#E8D8B8" strokeWidth={1.1} fill="none" strokeLinecap="round" />}
      {t > 0.6 && <path d={`M ${CX + 1} 222 q 8 3 11 ${r(rootLen * 0.35)}`} stroke="#E8D8B8" strokeWidth={1.1} fill="none" strokeLinecap="round" />}
      {/* sunflower seed */}
      <g transform={`translate(${CX} 206) rotate(-18)`}>
        <path d="M 0 -11 C 7 -9, 7 6, 0 11 C -7 6, -7 -9, 0 -11 Z" fill="#2E2520" stroke="#1C1612" strokeWidth={1} />
        <path d="M -2.4 -8 L -2.2 8 M 2.4 -8 L 2.2 8" stroke="#EDE3D1" strokeWidth={1.3} strokeLinecap="round" />
        <path d="M 0 -10 L 0 10" stroke="#EDE3D1" strokeWidth={0.9} strokeOpacity={0.7} strokeLinecap="round" />
      </g>
      {/* emerging hook at week 7 */}
      {t > 0.9 && <path d={`M ${CX + 2} 197 q 2 -10 -4 -12`} stroke={STEM} strokeWidth={3} fill="none" strokeLinecap="round" />}
    </g>
  );
}

function SproutStage({ t }: { t: number }) {
  const h = lerp(22, 62, t);
  const top = stemPoint(h, 2, 1);
  return (
    <g>
      <Soil cutaway={false} />
      <Stem height={h} lean={2} />
      <Leaf x={top.x} y={top.y} size={lerp(14, 22, t)} angle={-28} />
      <Leaf x={top.x} y={top.y} size={lerp(14, 22, t)} angle={-28} flip />
      {t > 0.5 && (
        <>
          <Leaf x={stemPoint(h, 2, 0.55).x} y={stemPoint(h, 2, 0.55).y} size={lerp(10, 20, (t - 0.5) * 2)} angle={-18} />
          <Leaf x={stemPoint(h, 2, 0.55).x} y={stemPoint(h, 2, 0.55).y} size={lerp(10, 20, (t - 0.5) * 2)} angle={-18} flip />
        </>
      )}
    </g>
  );
}

function StalkStage({ t }: { t: number }) {
  const h = lerp(72, 138, t);
  const lean = 3;
  const pairs = Math.round(lerp(2, 5, t));
  const leaves: ReactElement[] = [];
  for (let i = 0; i < pairs; i++) {
    const f = 0.22 + (i / Math.max(1, pairs)) * 0.62;
    const p = stemPoint(h, lean, f);
    const size = lerp(30, 18, i / Math.max(1, pairs - 1 || 1)) * lerp(0.85, 1.1, t);
    leaves.push(<Leaf key={`l${i}`} x={p.x} y={p.y} size={size} angle={-22 + i * 3} flip={i % 2 === 1} />);
  }
  const top = stemPoint(h, lean, 1);
  const budR = t > 0.4 ? lerp(4, 9, (t - 0.4) / 0.6) : 0;
  return (
    <g>
      <Soil cutaway={false} />
      <Stem height={h} lean={lean} />
      {leaves}
      {budR > 0 ? (
        <g>
          <circle cx={top.x} cy={top.y - budR * 0.6} r={budR} fill={LEAF} stroke={LEAF_DARK} strokeWidth={1.3} />
          <path d={`M ${r(top.x - budR)} ${r(top.y - budR * 0.4)} l ${r(budR)} ${r(-budR * 1.4)} l ${r(budR)} ${r(budR * 1.4)}`} fill={STEM} stroke={LEAF_DARK} strokeWidth={1} strokeLinejoin="round" />
        </g>
      ) : (
        <>
          <Leaf x={top.x} y={top.y} size={12} angle={-60} />
          <Leaf x={top.x} y={top.y} size={12} angle={-60} flip />
        </>
      )}
    </g>
  );
}

function BudStage({ t }: { t: number }) {
  const h = 146;
  const lean = 4;
  const pairs = 5;
  const leaves: ReactElement[] = [];
  for (let i = 0; i < pairs; i++) {
    const f = 0.2 + (i / pairs) * 0.62;
    const p = stemPoint(h, lean, f);
    leaves.push(<Leaf key={i} x={p.x} y={p.y} size={lerp(32, 20, i / (pairs - 1))} angle={-20 + i * 3} flip={i % 2 === 1} />);
  }
  const top = stemPoint(h, lean, 1);
  const cy = top.y - 10;
  const open = lerp(0.15, 0.7, t);
  return (
    <g>
      <Soil cutaway={false} />
      <Stem height={h} lean={lean} />
      {leaves}
      <g>
        <Petals cx={top.x} cy={cy} n={14} inner={8} outer={lerp(14, 26, open)} width={lerp(4, 7, open)} fill={GOLD_DEEP} stroke={GOLD_EDGE} offset={12} />
        <Petals cx={top.x} cy={cy} n={12} inner={6} outer={lerp(11, 17, open)} width={5} fill={LEAF} stroke={LEAF_DARK} />
        <circle cx={top.x} cy={cy} r={lerp(9, 12, t)} fill={STEM} stroke={LEAF_DARK} strokeWidth={1.2} />
        {t > 0.5 && <circle cx={top.x} cy={cy} r={lerp(3, 7, (t - 0.5) * 2)} fill={SEED_DARK} opacity={0.85} />}
      </g>
    </g>
  );
}

function BloomStage({ t }: { t: number }) {
  const h = 148;
  const lean = 6;
  const pairs = 5;
  const leaves: ReactElement[] = [];
  for (let i = 0; i < pairs; i++) {
    const f = 0.18 + (i / pairs) * 0.6;
    const p = stemPoint(h, lean, f);
    leaves.push(<Leaf key={i} x={p.x} y={p.y} size={lerp(34, 22, i / (pairs - 1))} angle={-18 + i * 3} flip={i % 2 === 1} />);
  }
  const top = stemPoint(h, lean, 1);
  const cx = top.x + 2;
  const cy = top.y - 18;
  const scale = lerp(0.88, 1.05, t);
  return (
    <g>
      <Soil cutaway={false} />
      <Stem height={h} lean={lean} />
      {leaves}
      <g transform={`translate(${r(cx)} ${r(cy)}) scale(${r(scale * 100) / 100}) translate(${r(-cx)} ${r(-cy)})`}>
        <circle cx={cx} cy={cy} r={50} fill={GOLD} fillOpacity={0.12} />
        <Petals cx={cx} cy={cy} n={18} inner={14} outer={44} width={8} fill={GOLD_DEEP} stroke={GOLD_EDGE} offset={10} />
        <Petals cx={cx} cy={cy} n={18} inner={12} outer={39} width={7.5} fill={GOLD} stroke={GOLD_EDGE} />
        <Disc cx={cx} cy={cy} radius={17} />
      </g>
    </g>
  );
}

export function GrowingSunflower({ week, className, title }: { week: number; className?: string; title?: string }) {
  const stage = stageForWeek(week);
  const t = stageProgress(week, stage);
  const id = useId();
  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-labelledby={`${id}-t`}>
      <title id={`${id}-t`}>{title ?? `Sunflower — ${stage}`}</title>
      {/* sun glow */}
      <circle cx={158} cy={38} r={18} fill={GOLD} fillOpacity={0.18} />
      <circle cx={158} cy={38} r={10} fill={GOLD} fillOpacity={0.28} />
      <g className="animate-sway" style={{ transformBox: 'view-box', transformOrigin: `${CX}px ${GROUND}px` }}>
        {stage === 'seed' && <SeedStage t={t} />}
        {stage === 'sprout' && <SproutStage t={t} />}
        {stage === 'stalk' && <StalkStage t={t} />}
        {stage === 'bud' && <BudStage t={t} />}
        {stage === 'bloom' && <BloomStage t={t} />}
      </g>
    </svg>
  );
}

/** Small decorative sunflower used for watermarks, the kick button and empty states. */
export function SunflowerMark({ className, petals = 16 }: { className?: string; petals?: number }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <Petals cx={50} cy={50} n={petals} inner={12} outer={46} width={8} fill={GOLD_DEEP} stroke={GOLD_EDGE} offset={360 / petals / 2} />
      <Petals cx={50} cy={50} n={petals} inner={10} outer={41} width={7.5} fill={GOLD} stroke={GOLD_EDGE} />
      <Disc cx={50} cy={50} radius={18} />
    </svg>
  );
}

/** Thin botanical line-art sprig for journal and section accents. */
export function BotanicalSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 30 C 30 26, 60 24, 116 12" />
      <path d="M28 27 c -2 -8 4 -13 10 -14 c 0 7 -4 12 -10 14 z" />
      <path d="M48 24.5 c 2 7 -2 12 -8 14 c -1 -6 2 -11 8 -14 z" />
      <path d="M66 21 c -1 -8 5 -12 11 -13 c 0 7 -5 11 -11 13 z" />
      <path d="M86 17 c 2 6 -1 11 -7 13 c -1 -6 2 -10 7 -13 z" />
      <circle cx="112" cy="12" r="3.2" />
    </svg>
  );
}
