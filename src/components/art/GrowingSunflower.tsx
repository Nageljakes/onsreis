import { useId, type CSSProperties, type ReactElement, type ReactNode } from 'react';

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

function stageProgress(week: number, stage: SunflowerStage): number {
  const [a, b] = RANGES[stage];
  return b === a ? 1 : Math.min(1, Math.max(0, (week - a) / (b - a)));
}

const GROUND = 190;
const CX = 100;
const STEM = '#22C55E';
const STEM_DARK = '#15803D';
const LEAF = '#34D399';
const LEAF_DARK = '#16A34A';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const r = (n: number) => Math.round(n * 10) / 10;

function Leaf({ x, y, size, angle, flip = false }: { x: number; y: number; size: number; angle: number; flip?: boolean }) {
  const s = size;
  const d = `M 0 0 C ${r(s * 0.35)} ${r(-s * 0.48)}, ${r(s * 0.85)} ${r(-s * 0.42)}, ${r(s)} 0 C ${r(s * 0.8)} ${r(s * 0.38)}, ${r(s * 0.35)} ${r(s * 0.36)}, 0 0 Z`;
  return (
    <g transform={`translate(${r(x)} ${r(y)}) rotate(${r(flip ? 180 - angle : angle)}) ${flip ? 'scale(1 -1)' : ''}`}>
      <path d={d} fill={LEAF} />
      <path d={`M 2 0 Q ${r(s * 0.5)} ${r(-s * 0.08)} ${r(s * 0.88)} 0`} stroke={LEAF_DARK} strokeOpacity={0.4} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <ellipse cx={r(s * 0.36)} cy={r(-s * 0.14)} rx={r(s * 0.2)} ry={r(s * 0.09)} fill="#FFFFFF" fillOpacity={0.34} transform={`rotate(-12 ${r(s * 0.36)} ${r(-s * 0.14)})`} />
    </g>
  );
}

function ClayPetals({
  cx,
  cy,
  n,
  inner,
  outer,
  width,
  fill,
  offset = 0,
}: {
  cx: number;
  cy: number;
  n: number;
  inner: number;
  outer: number;
  width: number;
  fill: string;
  offset?: number;
}) {
  const els: ReactElement[] = [];
  for (let i = 0; i < n; i++) {
    const deg = (360 / n) * i + offset;
    const tip = cy - outer;
    const base = cy - inner;
    const mid = cy - (inner + outer) / 2;
    const d = `M ${cx} ${r(base)} C ${r(cx - width)} ${r(mid + width * 0.5)}, ${r(cx - width * 0.72)} ${r(tip + width * 0.45)}, ${cx} ${r(tip)} C ${r(cx + width * 0.72)} ${r(tip + width * 0.45)}, ${r(cx + width)} ${r(mid + width * 0.5)}, ${cx} ${r(base)} Z`;
    els.push(
      <g key={i} transform={`rotate(${r(deg)} ${cx} ${cy})`}>
        <path d={d} fill={fill} />
        <ellipse cx={r(cx - width * 0.18)} cy={r(mid)} rx={r(width * 0.2)} ry={r((outer - inner) * 0.24)} fill="#FFFFFF" fillOpacity={0.28} />
      </g>,
    );
  }
  return <g>{els}</g>;
}

function ClayDisc({ cx, cy, radius, fill }: { cx: number; cy: number; radius: number; fill: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 2} r={radius} style={{ fill: 'var(--sf-shadow, #D92659)' }} fillOpacity={0.2} />
      <circle cx={cx} cy={cy} r={radius} fill={fill} />
      <ellipse
        cx={cx - radius * 0.3}
        cy={cy - radius * 0.36}
        rx={radius * 0.34}
        ry={radius * 0.18}
        fill="#FFFFFF"
        fillOpacity={0.48}
        transform={`rotate(-26 ${cx - radius * 0.3} ${cy - radius * 0.36})`}
      />
      <circle cx={cx - radius * 0.32} cy={cy + radius * 0.04} r={radius * 0.12} fill="#2D1620" />
      <circle cx={cx + radius * 0.32} cy={cy + radius * 0.04} r={radius * 0.12} fill="#2D1620" />
      <circle cx={cx - radius * 0.36} cy={cy - radius * 0.02} r={radius * 0.045} fill="#FFFFFF" />
      <circle cx={cx + radius * 0.28} cy={cy - radius * 0.02} r={radius * 0.045} fill="#FFFFFF" />
      <path d={`M ${r(cx - radius * 0.16)} ${r(cy + radius * 0.22)} Q ${cx} ${r(cy + radius * 0.38)} ${r(cx + radius * 0.16)} ${r(cy + radius * 0.22)}`} fill="none" stroke="#2D1620" strokeWidth={Math.max(1.4, radius * 0.08)} strokeLinecap="round" />
    </g>
  );
}

function Stem({ height, lean = 0 }: { height: number; lean?: number }) {
  const topX = CX + lean;
  const topY = GROUND - height;
  const d = `M ${CX} ${GROUND + 2} C ${CX - 4} ${r(GROUND - height * 0.35)}, ${r(topX + 5)} ${r(GROUND - height * 0.7)}, ${r(topX)} ${r(topY)}`;
  return (
    <g>
      <path d={d} stroke={STEM_DARK} strokeWidth={lerp(6, 10, Math.min(1, height / 150))} fill="none" strokeLinecap="round" strokeOpacity={0.45} />
      <path d={d} stroke={STEM} strokeWidth={lerp(4.2, 7.2, Math.min(1, height / 150))} fill="none" strokeLinecap="round" />
    </g>
  );
}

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

function Soil({ cutaway, soilId }: { cutaway: boolean; soilId: string }) {
  return (
    <g>
      {cutaway ? (
        <>
          <path d={`M 22 ${GROUND} Q 100 ${GROUND - 14} 178 ${GROUND} L 178 228 Q 100 238 22 228 Z`} fill={`url(#${soilId})`} />
          <ellipse cx={CX} cy={GROUND + 2} rx={72} ry={10} fill="#FFFFFF" fillOpacity={0.14} />
          {[
            [44, 208, 2.5], [68, 222, 1.8], [148, 206, 2.2], [136, 224, 1.7], [166, 214, 1.8], [34, 222, 1.6], [118, 228, 1.7],
          ].map(([x, y, rad], i) => (
            <circle key={i} cx={x} cy={y} r={rad} fill="#FFFFFF" fillOpacity={0.18} />
          ))}
        </>
      ) : (
        <>
          <ellipse cx={CX} cy={GROUND + 6} rx={74} ry={14} fill={`url(#${soilId})`} />
          <ellipse cx={CX} cy={GROUND + 2} rx={62} ry={8} fill="#FFFFFF" fillOpacity={0.14} />
        </>
      )}
    </g>
  );
}

function SeedStage({ t, soilId, discId }: { t: number; soilId: string; discId: string }) {
  const rootLen = lerp(4, 22, t);
  return (
    <g>
      <Soil cutaway soilId={soilId} />
      <path d={`M ${CX} 214 q -3 ${r(rootLen * 0.5)} -1 ${r(rootLen)}`} stroke="#FCE7F3" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={t > 0.05 ? 1 : 0} />
      {t > 0.4 && <path d={`M ${CX - 1} 220 q -8 4 -12 ${r(rootLen * 0.4)}`} stroke="#FCE7F3" strokeWidth={1.6} fill="none" strokeLinecap="round" />}
      {t > 0.6 && <path d={`M ${CX + 1} 222 q 8 3 11 ${r(rootLen * 0.35)}`} stroke="#FCE7F3" strokeWidth={1.6} fill="none" strokeLinecap="round" />}
      {/* Glossy clay seed */}
      <g transform={`translate(${CX} 206) rotate(-14)`}>
        <ellipse cx={0} cy={0} rx={10} ry={13} fill={`url(#${discId})`} />
        <ellipse cx={-3.5} cy={-4.5} rx={3} ry={5} fill="#FFFFFF" fillOpacity={0.45} transform="rotate(-12 -3.5 -4.5)" />
      </g>
      {t > 0.85 && <path d={`M ${CX + 2} 195 q 2 -11 -5 -13`} stroke={STEM} strokeWidth={4} fill="none" strokeLinecap="round" />}
    </g>
  );
}

function SproutStage({ t, soilId }: { t: number; soilId: string }) {
  const h = lerp(26, 66, t);
  const top = stemPoint(h, 2, 1);
  return (
    <g>
      <Soil cutaway={false} soilId={soilId} />
      <Stem height={h} lean={2} />
      <Leaf x={top.x} y={top.y} size={lerp(16, 26, t)} angle={-26} />
      <Leaf x={top.x} y={top.y} size={lerp(16, 26, t)} angle={-26} flip />
      {t > 0.45 && (
        <>
          <Leaf x={stemPoint(h, 2, 0.55).x} y={stemPoint(h, 2, 0.55).y} size={lerp(12, 22, (t - 0.45) * 1.8)} angle={-18} />
          <Leaf x={stemPoint(h, 2, 0.55).x} y={stemPoint(h, 2, 0.55).y} size={lerp(12, 22, (t - 0.45) * 1.8)} angle={-18} flip />
        </>
      )}
    </g>
  );
}

function StalkStage({ t, soilId, petalId }: { t: number; soilId: string; petalId: string }) {
  const h = lerp(74, 138, t);
  const lean = 3;
  const pairs = Math.round(lerp(2, 5, t));
  const leaves: ReactElement[] = [];
  for (let i = 0; i < pairs; i++) {
    const f = 0.22 + (i / Math.max(1, pairs)) * 0.62;
    const p = stemPoint(h, lean, f);
    const size = lerp(32, 20, i / Math.max(1, pairs - 1 || 1)) * lerp(0.85, 1.1, t);
    leaves.push(<Leaf key={`l${i}`} x={p.x} y={p.y} size={size} angle={-22 + i * 3} flip={i % 2 === 1} />);
  }
  const top = stemPoint(h, lean, 1);
  const budR = t > 0.35 ? lerp(6, 12, (t - 0.35) / 0.65) : 0;
  return (
    <g>
      <Soil cutaway={false} soilId={soilId} />
      <Stem height={h} lean={lean} />
      {leaves}
      {budR > 0 ? (
        <g>
          <circle cx={top.x} cy={top.y - budR * 0.6} r={budR} fill={`url(#${petalId})`} />
          <ellipse cx={top.x - budR * 0.3} cy={top.y - budR * 0.9} rx={budR * 0.32} ry={budR * 0.2} fill="#FFFFFF" fillOpacity={0.42} />
        </g>
      ) : (
        <>
          <Leaf x={top.x} y={top.y} size={14} angle={-58} />
          <Leaf x={top.x} y={top.y} size={14} angle={-58} flip />
        </>
      )}
    </g>
  );
}

function BudStage({ t, soilId, petalId, innerId, discId }: { t: number; soilId: string; petalId: string; innerId: string; discId: string }) {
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
  const open = lerp(0.2, 0.72, t);
  return (
    <g>
      <Soil cutaway={false} soilId={soilId} />
      <Stem height={h} lean={lean} />
      {leaves}
      <ClayPetals cx={top.x} cy={cy} n={10} inner={8} outer={lerp(16, 28, open)} width={lerp(6, 10, open)} fill={`url(#${petalId})`} offset={18} />
      <ClayPetals cx={top.x} cy={cy} n={10} inner={6} outer={lerp(12, 21, open)} width={lerp(5, 8, open)} fill={`url(#${innerId})`} />
      <ClayDisc cx={top.x} cy={cy} radius={lerp(9, 13, t)} fill={`url(#${discId})`} />
    </g>
  );
}

function BloomStage({ t, soilId, petalId, innerId, discId }: { t: number; soilId: string; petalId: string; innerId: string; discId: string }) {
  const h = 148;
  const lean = 5;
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
  const scale = lerp(0.9, 1.06, t);
  return (
    <g>
      <Soil cutaway={false} soilId={soilId} />
      <Stem height={h} lean={lean} />
      {leaves}
      <g transform={`translate(${r(cx)} ${r(cy)}) scale(${r(scale * 100) / 100}) translate(${r(-cx)} ${r(-cy)})`}>
        <circle cx={cx} cy={cy} r={48} style={{ fill: 'var(--sf-glow, #FF7AA0)' }} fillOpacity={0.14} />
        <ClayPetals cx={cx} cy={cy} n={10} inner={14} outer={44} width={14} fill={`url(#${petalId})`} offset={18} />
        <ClayPetals cx={cx} cy={cy} n={10} inner={12} outer={36} width={11.5} fill={`url(#${innerId})`} />
        <ClayDisc cx={cx} cy={cy} radius={18} fill={`url(#${discId})`} />
      </g>
    </g>
  );
}

type SunflowerVariant = 'rose' | 'golden';

const PALETTES: Record<
  SunflowerVariant,
  { petal: [string, string, string]; inner: [string, string, string]; disc: [string, string, string]; shadow: string; glow: string; halo: string }
> = {
  rose: {
    petal: ['#FF88A8', '#FF4D79', '#DC295B'],
    inner: ['#FFD2DD', '#FFA0BC', '#F45B84'],
    disc: ['#FFF5BE', '#FFD166', '#F59E0B'],
    shadow: '#D92659',
    glow: '#FF7AA0',
    halo: '#FF7AA0',
  },
  golden: {
    petal: ['#FFE58A', '#FFC21A', '#EE9200'],
    inner: ['#FFF4C2', '#FFD95A', '#F5AE00'],
    disc: ['#E2AA6E', '#A8652F', '#6E3D1B'],
    shadow: '#7A4300',
    glow: '#FFC21A',
    halo: '#FFB300',
  },
};

/**
 * Pregnancy-linked growing flower. `week` may be fractional (e.g. week + day / 7)
 * so growth within a stage moves a little every day.
 */
export function GrowingSunflower({
  week,
  className,
  title,
  variant = 'rose',
  showSun = true,
  extras,
}: {
  week: number;
  className?: string;
  title?: string;
  variant?: SunflowerVariant;
  showSun?: boolean;
  /** Extra SVG content drawn on top of the plant (viewBox 0 -30 200 270). */
  extras?: ReactNode;
}) {
  const stage = stageForWeek(Math.floor(week));
  const t = stageProgress(week, stage);
  const pal = PALETTES[variant];
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const petalId = `gf-p-${uid}`;
  const innerId = `gf-i-${uid}`;
  const discId = `gf-d-${uid}`;
  const soilId = `gf-s-${uid}`;
  const haloId = `gf-h-${uid}`;

  return (
    <svg
      viewBox="0 -30 200 270"
      className={className}
      role="img"
      aria-labelledby={`${uid}-t`}
      style={{ '--sf-shadow': pal.shadow, '--sf-glow': pal.glow } as CSSProperties}
    >
      <title id={`${uid}-t`}>{title ?? `Sunbloom — ${stage}`}</title>
      <defs>
        <linearGradient id={petalId} x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stopColor={pal.petal[0]} />
          <stop offset="50%" stopColor={pal.petal[1]} />
          <stop offset="100%" stopColor={pal.petal[2]} />
        </linearGradient>
        <linearGradient id={innerId} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={pal.inner[0]} />
          <stop offset="60%" stopColor={pal.inner[1]} />
          <stop offset="100%" stopColor={pal.inner[2]} />
        </linearGradient>
        <radialGradient id={discId} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor={pal.disc[0]} />
          <stop offset="55%" stopColor={pal.disc[1]} />
          <stop offset="100%" stopColor={pal.disc[2]} />
        </radialGradient>
        <linearGradient id={soilId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B8878E" />
          <stop offset="100%" stopColor="#7C535A" />
        </linearGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD166" stopOpacity="0.45" />
          <stop offset="100%" stopColor={pal.halo} stopOpacity="0" />
        </radialGradient>
      </defs>
      {showSun && (
        <>
          {/* Warm subsurface sun glow */}
          <circle cx={154} cy={40} r={26} fill={`url(#${haloId})`} />
          <circle cx={154} cy={40} r={10} fill="#FFD166" fillOpacity={0.62} />
        </>
      )}
      <g className="animate-sway" style={{ transformBox: 'view-box', transformOrigin: `${CX}px ${GROUND}px` }}>
        {stage === 'seed' && <SeedStage t={t} soilId={soilId} discId={discId} />}
        {stage === 'sprout' && <SproutStage t={t} soilId={soilId} />}
        {stage === 'stalk' && <StalkStage t={t} soilId={soilId} petalId={petalId} />}
        {stage === 'bud' && <BudStage t={t} soilId={soilId} petalId={petalId} innerId={innerId} discId={discId} />}
        {stage === 'bloom' && <BloomStage t={t} soilId={soilId} petalId={petalId} innerId={innerId} discId={discId} />}
      </g>
      {extras}
    </svg>
  );
}

/** Tactile 3D clay blossom mark used in Header, KickCounter, and ContractionTimer. */
export function SunflowerMark({ className, petals = 8 }: { className?: string; petals?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pOuter = `sm-o-${uid}`;
  const pInner = `sm-i-${uid}`;
  const disc = `sm-d-${uid}`;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={pOuter} x1="25%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stopColor="#FF88A8" />
          <stop offset="52%" stopColor="#FF4D79" />
          <stop offset="100%" stopColor="#DC295B" />
        </linearGradient>
        <linearGradient id={pInner} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFD2DD" />
          <stop offset="60%" stopColor="#FFA0BC" />
          <stop offset="100%" stopColor="#F45B84" />
        </linearGradient>
        <radialGradient id={disc} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFF5BE" />
          <stop offset="55%" stopColor="#FFD166" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
      </defs>
      <ClayPetals cx={50} cy={50} n={petals} inner={11} outer={46} width={15} fill={`url(#${pOuter})`} offset={360 / petals / 2} />
      <ClayPetals cx={50} cy={50} n={petals} inner={10} outer={36} width={12} fill={`url(#${pInner})`} />
      <ClayDisc cx={50} cy={50} radius={19} fill={`url(#${disc})`} />
    </svg>
  );
}

/** Delicate botanical sprig accent for Journal cards. */
export function BotanicalSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 30 C 30 26, 60 24, 116 12" />
      <path d="M28 27 c -2 -8 4 -13 10 -14 c 0 7 -4 12 -10 14 z" />
      <path d="M48 24.5 c 2 7 -2 12 -8 14 c -1 -6 2 -11 8 -14 z" />
      <path d="M66 21 c -1 -8 5 -12 11 -13 c 0 7 -5 11 -11 13 z" />
      <path d="M86 17 c 2 6 -1 11 -7 13 c -1 -6 2 -10 7 -13 z" />
      <circle cx="112" cy="12" r="3.2" fill="currentColor" fillOpacity={0.2} />
    </svg>
  );
}
