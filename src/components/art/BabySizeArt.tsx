import { useId, type ReactElement } from 'react';
import type { ArtKey } from '../../types';

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

const SHADOW = '#4A333D';
const WHITE = '#FFFFFF';

/** Round to one decimal so generated path strings stay compact. */
const f = (n: number) => Math.round(n * 10) / 10;

/** Outline stroke props: gentle darker line with rounded joins. */
const o = (stroke: string, w = 1.5) => ({
  stroke,
  strokeWidth: w,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
});

function Shadow({ rx = 30, cx = 60, cy = 106 }: { rx?: number; cx?: number; cy?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={Math.max(3, f(rx * 0.14))} fill={SHADOW} opacity={0.08} />;
}

function Hi({ cx, cy, rx, ry, r = 0, op = 0.35 }: { cx: number; cy: number; rx: number; ry: number; r?: number; op?: number }) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill={WHITE}
      opacity={op}
      transform={r ? `rotate(${r} ${cx} ${cy})` : undefined}
    />
  );
}

/** A simple leaf whose stem sits at (x, y), pointing along +x before rotation. */
function Leaf({
  x,
  y,
  r = 0,
  s = 1,
  fill = '#7FA650',
  line = '#557A2A',
}: {
  x: number;
  y: number;
  r?: number;
  s?: number;
  fill?: string;
  line?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 C 5 -7.5, 15 -8.5, 22 0 C 15 8, 5 7, 0 0 Z" fill={fill} {...o(line, 1.5 / s)} />
      <path d="M1.5 0 C 8 -0.8, 14 -0.8, 19.5 0" fill="none" {...o(line, 1 / s)} opacity={0.7} />
    </g>
  );
}

/** A stem drawn as a thick stroke with a darker outline stroke underneath. */
function Stem({ d, w = 4, color = '#7A5C3A', line = '#54402A' }: { d: string; w?: number; color?: string; line?: string }) {
  return (
    <>
      <path d={d} fill="none" {...o(line, w + 3)} />
      <path d={d} fill="none" {...o(color, w)} />
    </>
  );
}

/** Polygon points for a star / sepal crown, optionally squashed vertically. */
function starPts(cx: number, cy: number, ro: number, ri: number, n: number, sy = 1, rot = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? ro : ri;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    pts.push(`${f(cx + rad * Math.cos(a))},${f(cy + rad * Math.sin(a) * sy)}`);
  }
  return pts.join(' ');
}

/** A soft scalloped blob (lettuce / cauliflower) made of n bumps. */
function blob(cx: number, cy: number, rx: number, ry: number, n: number, amp: number, phase = 0): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = phase + (i * 2 * Math.PI) / n;
    const a1 = phase + ((i + 1) * 2 * Math.PI) / n;
    const am = (a0 + a1) / 2;
    if (i === 0) d += `M${f(cx + rx * Math.cos(a0))} ${f(cy + ry * Math.sin(a0))}`;
    d += `Q${f(cx + (rx + amp * 2) * Math.cos(am))} ${f(cy + (ry + amp * 2) * Math.sin(am))} ${f(cx + rx * Math.cos(a1))} ${f(
      cy + ry * Math.sin(a1),
    )}`;
  }
  return d + 'Z';
}

/**
 * Meridian lines across a sphere/ellipsoid (for melon stripes, ribs, cob rows).
 * `horizontal` puts the poles at left/right instead of top/bottom.
 */
function meridians(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  ts: number[],
  wiggle = 0,
  horizontal = false,
  steps = 16,
): string {
  const span = Math.PI * 0.94;
  return ts
    .map((t) => {
      let d = '';
      for (let i = 0; i <= steps; i++) {
        const th = -span / 2 + (i * span) / steps;
        const w = (i % 2 ? 1 : -1) * wiggle * Math.cos(th);
        const x = horizontal ? cx + rx * Math.sin(th) : cx + t * rx * Math.cos(th) + w;
        const y = horizontal ? cy + t * ry * Math.cos(th) + w : cy + ry * Math.sin(th);
        d += `${i === 0 ? 'M' : 'L'}${f(x)} ${f(y)}`;
      }
      return d;
    })
    .join('');
}

/** Curved "latitude" lines across a sphere seen slightly from above. */
function parallels(cx: number, cy: number, rx: number, ry: number, ss: number[], bulge = 0.18): string {
  return ss
    .map((s) => {
      const k = Math.sqrt(1 - s * s);
      const y = cy + ry * s;
      const w = rx * k * 0.97;
      return `M${f(cx - w)} ${f(y)}Q${f(cx)} ${f(y + ry * bulge * 2 * k)} ${f(cx + w)} ${f(y)}`;
    })
    .join('');
}

/** Many tiny circles in a single path (keeps element count low). */
function dots(pts: ReadonlyArray<readonly [number, number]>, r: number): string {
  return pts.map(([x, y]) => `M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0`).join('');
}

/** Diagonal chords clipped analytically to an ellipse (pineapple pattern). */
function chords(cx: number, cy: number, rx: number, ry: number, bs: number[], inset = 0.96): string {
  const ax = rx * inset;
  const ay = ry * inset;
  let d = '';
  for (const m of [1, -1]) {
    for (const b of bs) {
      const A = 1 / (ax * ax) + (m * m) / (ay * ay);
      const B = (2 * m * b) / (ay * ay);
      const C = (b * b) / (ay * ay) - 1;
      const disc = B * B - 4 * A * C;
      if (disc <= 0) continue;
      const u1 = (-B - Math.sqrt(disc)) / (2 * A);
      const u2 = (-B + Math.sqrt(disc)) / (2 * A);
      d += `M${f(cx + u1)} ${f(cy + m * u1 + b)}L${f(cx + u2)} ${f(cy + m * u2 + b)}`;
    }
  }
  return d;
}

/* ------------------------------------------------------------------ */
/*  Pre-computed geometry                                              */
/* ------------------------------------------------------------------ */

const MEALIE_COLS = meridians(60, 58, 18, 42, [-0.75, -0.42, -0.1, 0.22, 0.55, 0.85], 0, false, 18);
const MEALIE_ROWS = parallels(
  60,
  58,
  18,
  42,
  Array.from({ length: 12 }, (_, i) => -0.86 + i * 0.156),
  0.03,
);

const SPANSPEK_NET =
  meridians(50, 58, 34, 34, [-0.8, -0.4, 0, 0.4, 0.8]) + parallels(50, 58, 34, 34, [-0.66, -0.33, 0, 0.33, 0.66], 0.12);

const MINI_MELON_STRIPES = meridians(60, 66, 30, 30, [-0.78, -0.4, 0, 0.4, 0.78], 1.8, false, 14);
const WATERMELON_STRIPES = meridians(54, 54, 42, 32, [-0.82, -0.46, -0.1, 0.27, 0.62], 2, true, 18);

const PINE_B = [-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50];
const PINE_LINES = chords(60, 75, 24, 29, PINE_B);
const PINE_EYES: [number, number][] = [];
for (const b1 of PINE_B) {
  for (const b2 of PINE_B) {
    const dx = (b2 + 5 - (b1 + 5)) / 2;
    const dy = (b1 + 5 + (b2 + 5)) / 2;
    if ((dx / 24) ** 2 + (dy / 29) ** 2 < 0.72) PINE_EYES.push([60 + dx, 75 + dy]);
  }
}

const FIG = 'M60 20 C 66 20, 66 30, 70 36 C 88 48, 94 72, 84 88 C 76 100, 44 100, 36 88 C 26 72, 32 48, 50 36 C 54 30, 54 20, 60 20 Z';
const AVO = 'M60 16 C 72 16, 76 32, 80 44 C 90 60, 94 76, 86 90 C 78 104, 42 104, 34 90 C 26 76, 30 60, 40 44 C 44 32, 48 16, 60 16 Z';
const PAPAYA =
  'M16 62 C 16 46, 34 38, 56 40 C 74 41, 88 46, 98 52 C 108 58, 108 72, 98 78 C 88 84, 74 87, 56 86 C 34 86, 16 78, 16 62 Z';
const BANANA_1 = 'M-3 0 C -10 30, 12 58, 46 60 C 52 60, 56 57, 54 53 C 30 50, 12 30, 5 0 Z';

/* ------------------------------------------------------------------ */
/*  Re-usable sub-illustrations                                        */
/* ------------------------------------------------------------------ */

function SunSeed({ transform }: { transform: string }) {
  const body = 'M0 -40 C 14 -26, 24 2, 20 24 C 17 36, -17 36, -20 24 C -24 2, -14 -26, 0 -40 Z';
  return (
    <g transform={transform}>
      <path d={body} fill="#3B342E" />
      <path d="M-2.5 -34 C -12 -22, -18 0, -16 25 M2.5 -34 C 12 -22, 18 0, 16 25" fill="none" {...o('#EFE6D0', 3.4)} />
      <path d="M0 -31 C -4 -12, -7 8, -6 30 M0 -31 C 4 -12, 7 8, 6 30" fill="none" {...o('#A0968A', 2)} />
      <path d="M0 -28 L 0 31" fill="none" {...o('#D9CFBC', 1)} opacity={0.55} />
      <path d={body} fill="none" {...o('#221D19', 1.5)} />
      <Hi cx={-9} cy={-8} rx={3.2} ry={12} r={-14} />
    </g>
  );
}

function BananaPiece({ transform, fill = '#F3CF4E' }: { transform: string; fill?: string }) {
  return (
    <g transform={transform}>
      <path d={BANANA_1} fill={fill} {...o('#C29A2B', 1.6)} />
      <path d="M1 5 C 0 30, 18 50, 50 56" fill="none" {...o('#D7AE36', 1.3)} opacity={0.75} />
      <path d="M6 10 C 10 28, 22 42, 38 48" fill="none" {...o(WHITE, 2.4)} opacity={0.3} />
      <circle cx={54} cy={55.5} r={2.2} fill="#5A4A2A" />
    </g>
  );
}

function ChardLeaf({ x, y, r, s, stem, fill }: { x: number; y: number; r: number; s: number; stem: string; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path
        d="M0 0 C -14 -4, -22 -18, -19 -32 C -17 -44, -8 -56, 0 -56 C 8 -56, 17 -44, 19 -32 C 22 -18, 14 -4, 0 0 Z"
        fill={fill}
        {...o('#2C5A2A', 1.5 / s)}
      />
      <path d="M0 2 L 0 -50" fill="none" {...o(stem, 2.6)} />
      <path d="M0 -12 L -11 -21 M0 -12 L 11 -21 M0 -26 L -12 -35 M0 -26 L 12 -35 M0 -39 L -7 -46 M0 -39 L 7 -46" fill="none" {...o(stem, 1.2)} opacity={0.85} />
      <Hi cx={-8} cy={-34} rx={3} ry={9} r={10} op={0.2} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  The illustrations                                                  */
/* ------------------------------------------------------------------ */

const ART: Record<ArtKey, () => ReactElement> = {
  poppySeed: () => (
    <>
      <Shadow rx={36} cy={103} />
      <path d="M14 92 C 26 60, 62 46, 96 52 C 88 82, 52 102, 14 92 Z" fill="#D5E4B8" {...o('#93AD72')} />
      <path d="M18 90 C 40 78, 66 62, 94 53" fill="none" {...o('#93AD72', 1.2)} />
      <path
        d="M36 81 Q 39 74 43 70 M52 73 Q 56 66 61 62 M66 65 Q 70 60 75 58 M40 79 Q 46 85 53 87 M56 70 Q 63 76 71 77"
        fill="none"
        {...o('#93AD72', 1)}
        opacity={0.7}
      />
      <Hi cx={44} cy={70} rx={12} ry={3} r={-28} op={0.3} />
      <path d="M61 77 L 71 56" fill="none" stroke="#8C7B6B" strokeWidth={1} strokeDasharray="2 3" strokeLinecap="round" opacity={0.8} />
      <ellipse cx={58} cy={80} rx={2.6} ry={2} fill="#4A5468" transform="rotate(-20 58 80)" />
      <Stem d="M94 22 L 104 12" w={4} color="#B59E86" line="#7E6C5A" />
      <circle cx={80} cy={36} r={20} fill="#FFFDF7" fillOpacity={0.9} {...o('#8C7B6B', 2.2)} />
      <g transform="translate(80 37) scale(1.25)">
        <path
          d="M-9 -1 C -9 -8, 1 -10, 7 -6 C 11 -3, 11 4, 6 7 C 2 9, -2 7, -3 4 C -4 2, -9 4, -9 -1 Z"
          fill="#4A5468"
          {...o('#2F3644', 1.2)}
        />
        <path d={dots([[-4, -3], [1, -5], [4, 0], [0, 2], [-5, 1], [5, -4]], 0.7)} fill="#7A8598" />
        <Hi cx={-3} cy={-5} rx={3} ry={1.5} r={-15} op={0.4} />
      </g>
      <Hi cx={72} cy={26} rx={6} ry={3} r={-35} op={0.5} />
    </>
  ),

  sunflowerSeed: () => (
    <>
      <Shadow rx={38} cy={105} />
      <Leaf x={36} y={44} r={35} s={0.95} fill="#7FA650" line="#557A2A" />
      <g>
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            cx={28}
            cy={20}
            rx={3.4}
            ry={7}
            fill={i % 2 ? '#F2B63F' : '#EFAA2E'}
            {...o('#C48A22', 1)}
            transform={`rotate(${i * 30} 28 30)`}
          />
        ))}
        <circle cx={28} cy={30} r={7.5} fill="#6B4A2B" {...o('#4A3220', 1.2)} />
        <path d={dots([[25, 28], [29, 26], [31, 30], [27, 32], [24, 31.5], [31, 33.5], [28, 29.5]], 0.8)} fill="#3C2818" />
      </g>
      <SunSeed transform="translate(24 96) rotate(-75) scale(0.36)" />
      <SunSeed transform="translate(66 60) rotate(18) scale(1.05)" />
    </>
  ),

  pea: () => (
    <>
      <Shadow rx={46} cy={100} />
      <path d="M12 62 C 22 92, 92 98, 110 54 C 92 68, 34 74, 12 62 Z" fill="#6E9A45" {...o('#4D7330')} />
      {(
        [
          [36, 72, 10.5],
          [60, 75, 11],
          [84, 68, 10.5],
        ] as const
      ).map(([cx, cy, r]) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r={r} fill="#9CCB5A" {...o('#5E8A35')} />
          <path d={`M${cx + r * 0.9} ${cy - 2} A ${r} ${r} 0 0 1 ${cx - 3} ${cy + r * 0.95}`} fill="none" {...o('#7FB045', 2.4)} opacity={0.7} />
          <Hi cx={cx - 3.5} cy={cy - 4} rx={3.4} ry={2.2} r={-30} op={0.45} />
        </g>
      ))}
      <path d="M12 62 C 28 96, 94 96, 110 54 C 100 80, 44 92, 12 62 Z" fill="#A6CF68" {...o('#5E8A35')} />
      <Hi cx={52} cy={87} rx={16} ry={2.2} r={6} />
      <Leaf x={108} y={55} r={-135} s={0.42} fill="#6E9A45" line="#4D7330" />
      <Leaf x={108} y={55} r={-60} s={0.42} fill="#6E9A45" line="#4D7330" />
      <path d="M110 54 C 114 48, 113 40, 106 37 C 100 35, 98 42, 103 43" fill="none" {...o('#5E8A35', 1.6)} />
    </>
  ),

  blueberry: () => (
    <>
      <Shadow rx={30} cy={104} />
      <circle cx={60} cy={64} r={34} fill="#4E5D92" {...o('#343F6A')} />
      <path d="M94 64 A 34 34 0 0 1 36 88 C 58 96, 86 86, 90 54 Z" fill="#3E4A7A" opacity={0.6} />
      <ellipse cx={54} cy={58} rx={22} ry={19} fill="#AFBBDA" opacity={0.22} />
      <Hi cx={42} cy={54} rx={7} ry={4.5} r={-35} />
      <ellipse cx={60} cy={40} rx={11} ry={5} fill="#2B3458" />
      <polygon points={starPts(60, 40, 10, 4, 5, 0.5)} fill="#3B467A" {...o('#232B4A', 1.2)} />
      <ellipse cx={60} cy={40} rx={3} ry={1.5} fill="#1E2440" />
      <Leaf x={66} y={35} r={-35} s={0.85} fill="#7FA650" line="#557A2A" />
    </>
  ),

  raspberry: () => {
    const rows: [number, number, number][] = [
      [91, 2, 9],
      [83, 3, 9.5],
      [74, 4, 9.8],
      [64, 4, 11],
      [54, 5, 10.5],
      [45, 4, 11],
    ];
    return (
      <>
        <Shadow rx={24} cy={104} />
        <path d="M36 46 C 36 34, 84 34, 84 46 C 86 70, 72 98, 60 98 C 48 98, 34 70, 36 46 Z" fill="#A52B41" {...o('#7E1F31')} />
        {rows.flatMap(([y, n, step]) =>
          Array.from({ length: n }, (_, i) => {
            const x = 60 + (i - (n - 1) / 2) * step;
            return (
              <g key={`${y}-${i}`}>
                <circle cx={x} cy={y} r={6.4} fill="#D2405A" {...o('#8E2236', 1.1)} />
                <circle cx={x - 2} cy={y - 2.2} r={1.7} fill={WHITE} opacity={0.45} />
              </g>
            );
          }),
        )}
        <Stem d="M60 37 C 60 29, 62 23, 66 18" w={3} color="#6E9A47" line="#4D7330" />
        <polygon points={starPts(60, 38, 15, 4, 5, 0.45)} fill="#6E9A47" {...o('#4D7330', 1.2)} />
      </>
    );
  },

  grape: () => (
    <>
      <Shadow rx={26} cy={104} />
      <path d="M62 26 C 54 24, 50 18, 54 14 C 57 12, 59 16, 56 17" fill="none" {...o('#86A955', 1.3)} />
      <Stem d="M60 39 C 60 30, 62 24, 68 18" w={3} />
      <Leaf x={66} y={22} r={-25} s={1.35} fill="#86A955" line="#5E7F38" />
      <ellipse cx={60} cy={68} rx={27} ry={30} fill="#7E4E8E" {...o('#573466')} />
      <path d="M87 68 A 27 30 0 0 1 40 89 C 62 96, 82 84, 84 56 Z" fill="#663A75" opacity={0.6} />
      <ellipse cx={56} cy={62} rx={18} ry={20} fill="#C4A8D0" opacity={0.18} />
      <Hi cx={48} cy={56} rx={5} ry={10} r={20} />
      <ellipse cx={60} cy={39} rx={4} ry={2} fill="#7A5C3A" {...o('#54402A', 1)} />
    </>
  ),

  strawberry: () => (
    <>
      <Shadow rx={28} cy={106} />
      <path
        d="M60 102 C 38 94, 24 66, 28 50 C 31 38, 46 36, 60 40 C 74 36, 89 38, 92 50 C 96 66, 82 94, 60 102 Z"
        fill="#D9434A"
        {...o('#A12A33')}
      />
      <path d="M60 102 C 80 92, 94 66, 90 50 C 86 70, 76 90, 60 102 Z" fill="#B8323B" opacity={0.6} />
      {(
        [
          [42, 54], [54, 52], [66, 52], [78, 54], [36, 64], [48, 64], [60, 63], [72, 64], [84, 64],
          [42, 75], [54, 75], [66, 75], [78, 75], [48, 86], [60, 86], [72, 86], [60, 95],
        ] as const
      ).map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={1.4} ry={2.2} fill="#F4D58A" transform={`rotate(${(x - 60) * 0.6} ${x} ${y})`} />
      ))}
      <Hi cx={40} cy={60} rx={4} ry={9} r={20} />
      <Stem d="M60 38 C 60 30, 58 24, 54 20" w={3.5} color="#5F9440" line="#3F6C2A" />
      <polygon points={starPts(60, 41, 21, 6, 6, 0.48, -60)} fill="#5F9440" {...o('#3F6C2A', 1.3)} />
    </>
  ),

  fig: () => (
    <>
      <Shadow rx={42} cy={100} />
      <g transform="translate(40 66) scale(0.75) translate(-60 -62)">
        <Stem d="M60 22 C 60 16, 62 12, 65 9" w={4} color="#7A6A3A" line="#54482A" />
        <path d={FIG} fill="#6B3D63" {...o('#4A2844', 2)} />
        <path d="M84 88 C 76 100, 44 100, 36 88 C 52 94, 72 92, 88 76 Z" fill="#552E50" opacity={0.6} />
        <path d="M56 40 C 50 56, 48 74, 52 92 M66 40 C 72 56, 74 74, 70 92" fill="none" {...o('#5A3153', 1.4)} opacity={0.6} />
        <Hi cx={44} cy={62} rx={5} ry={12} r={15} />
      </g>
      <g transform="translate(76 62) scale(0.8) translate(-60 -62)">
        <path d={FIG} fill="#6B3D63" {...o('#4A2844', 1.9)} />
        <path d={FIG} fill="#F3E4C4" transform="translate(60 66) scale(0.86) translate(-60 -66)" />
        <path d={FIG} fill="#D8687C" transform="translate(60 70) scale(0.62) translate(-60 -70)" />
        <path d="M60 50 C 64 60, 66 72, 60 82 C 54 72, 56 60, 60 50 Z" fill="#E98C95" />
        <path
          d={dots(
            [[50, 60], [56, 54], [64, 55], [70, 62], [48, 72], [57, 66], [65, 70], [72, 74], [54, 80], [62, 82], [52, 66], [68, 80]],
            1.2,
          )}
          fill="#F6D9A0"
        />
        <Hi cx={46} cy={70} rx={3} ry={9} r={12} op={0.3} />
      </g>
    </>
  ),

  lime: () => (
    <>
      <Shadow rx={32} cy={102} />
      <Leaf x={90} y={58} r={-55} s={1.15} fill="#5E8F3A" line="#3F6A26" />
      <ellipse cx={95} cy={66} rx={3} ry={3.6} fill="#6E9F37" {...o('#547A2A', 1.2)} />
      <ellipse cx={25} cy={66} rx={3} ry={4} fill="#6E9F37" {...o('#547A2A', 1.2)} />
      <ellipse cx={60} cy={66} rx={34} ry={28} fill="#7AAE3F" {...o('#547A2A')} />
      <path d="M94 66 A 34 28 0 0 1 26 66 C 40 84, 80 86, 94 66 Z" fill="#669634" opacity={0.6} />
      <path d={dots([[40, 70], [50, 78], [66, 80], [78, 72], [72, 58], [56, 64], [84, 62], [46, 60]], 0.8)} fill="#A3CF68" opacity={0.8} />
      <Hi cx={46} cy={54} rx={11} ry={5} r={-18} />
    </>
  ),

  lemon: () => (
    <>
      <Shadow rx={34} cy={100} />
      <Leaf x={88} y={50} r={-55} s={1.15} fill="#6E9F45" line="#4D7330" />
      <path
        d="M22 64 C 22 56, 28 52, 32 50 C 40 36, 80 36, 88 50 C 92 52, 98 56, 98 64 C 98 72, 92 76, 88 78 C 80 92, 40 92, 32 78 C 28 76, 22 72, 22 64 Z"
        fill="#F2CD4B"
        {...o('#C49B2A')}
      />
      <path d="M88 78 C 80 92, 40 92, 32 78 C 48 84, 72 84, 92 70 Z" fill="#E0B634" opacity={0.6} />
      <path d={dots([[40, 66], [50, 74], [64, 76], [76, 70], [70, 56], [56, 62], [82, 60], [44, 56]], 0.8)} fill="#F8E28A" opacity={0.9} />
      <Hi cx={46} cy={52} rx={11} ry={4} r={-14} />
    </>
  ),

  naartjie: () => (
    <>
      <Shadow rx={32} cy={100} />
      <path
        d="M60 40 C 70 36, 92 40, 93 64 C 94 84, 78 94, 60 94 C 42 94, 26 84, 27 64 C 28 40, 50 36, 60 40 Z"
        fill="#EE8A2E"
        {...o('#C0651A')}
      />
      <path d="M60 40 C 46 52, 42 74, 48 93 M60 40 C 74 52, 78 74, 72 93 M60 40 C 34 46, 28 70, 34 84 M60 40 C 86 46, 92 70, 86 84" fill="none" {...o('#D9731E', 1.2)} opacity={0.6} />
      <path d="M93 64 C 94 84, 78 94, 60 94 C 42 94, 26 84, 27 64 C 36 82, 80 86, 93 64 Z" fill="#D9741F" opacity={0.5} />
      <path d={dots([[40, 66], [52, 78], [68, 80], [80, 70], [74, 56], [46, 54]], 0.8)} fill="#F6B266" />
      <Hi cx={42} cy={54} rx={9} ry={5} r={-30} />
      <Leaf x={60} y={40} r={-28} s={1.25} fill="#5E8F3A" line="#3F6A26" />
      <Leaf x={60} y={40} r={-150} s={0.85} fill="#6E9F45" line="#3F6A26" />
      <ellipse cx={60} cy={40} rx={3.5} ry={2} fill="#6E8F3A" {...o('#4A6326', 1)} />
    </>
  ),

  apple: () => (
    <>
      <Shadow rx={30} cy={104} />
      <path
        d="M60 40 C 50 32, 28 34, 26 58 C 24 82, 42 100, 54 98 C 57 97, 63 97, 66 98 C 78 100, 96 82, 94 58 C 92 34, 70 32, 60 40 Z"
        fill="#D2453E"
        {...o('#9C2C28')}
      />
      <ellipse cx={44} cy={62} rx={12} ry={18} fill="#E36A52" opacity={0.55} />
      <path d="M66 98 C 78 100, 96 82, 94 58 C 92 76, 82 92, 66 98 Z" fill="#B03530" opacity={0.6} />
      <path d={dots([[40, 76], [50, 84], [72, 80], [80, 66], [56, 70], [70, 52]], 0.7)} fill="#F3C2A0" opacity={0.6} />
      <path d="M54 42 C 57 44, 63 44, 66 42" fill="none" {...o('#8A2622', 1.3)} />
      <Hi cx={38} cy={54} rx={4} ry={8} r={20} />
      <Stem d="M60 42 C 60 34, 62 27, 66 22" w={3.5} />
      <Leaf x={63} y={30} r={-25} s={1.2} fill="#6E9F45" line="#4D7330" />
    </>
  ),

  avocado: () => (
    <>
      <Shadow rx={28} cy={104} />
      <path d={AVO} fill="#4E6B2E" {...o('#344A1D')} />
      <path d={AVO} fill="#B5CC66" transform="translate(60 68) scale(0.86) translate(-60 -68)" />
      <path d={AVO} fill="#E3E59A" transform="translate(60 72) scale(0.72) translate(-60 -72)" />
      <circle cx={60} cy={76} r={15} fill="#8A5A34" {...o('#5E3B1F')} />
      <path d="M75 76 A 15 15 0 0 1 48 85 C 60 90, 72 84, 73 70 Z" fill="#6E4526" opacity={0.6} />
      <Hi cx={54} cy={70} rx={4.5} ry={3} r={-30} op={0.4} />
      <Hi cx={46} cy={42} rx={2.5} ry={8} r={20} op={0.3} />
    </>
  ),

  pomegranate: () => (
    <>
      <Shadow rx={30} cy={104} />
      <circle cx={60} cy={68} r={32} fill="#B8323F" {...o('#84202C')} />
      <path d="M92 68 A 32 32 0 0 1 36 90 C 60 98, 86 86, 88 54 Z" fill="#982633" opacity={0.6} />
      <path d="M40 62 C 44 52, 50 46, 58 44" fill="none" {...o('#D8606A', 3)} opacity={0.45} />
      <Hi cx={46} cy={58} rx={5} ry={9} r={30} />
      <path
        d="M50 40 L 47 26 L 53 31 L 56 21 L 60 29 L 64 21 L 67 31 L 73 26 L 70 40 Z"
        fill="#A42C38"
        {...o('#84202C')}
      />
      <ellipse cx={60} cy={38} rx={9} ry={2.8} fill="#6E1A24" />
    </>
  ),

  bellPepper: () => (
    <>
      <Shadow rx={30} cy={104} />
      <path
        d="M60 36 C 50 30, 32 32, 30 50 C 28 66, 32 86, 42 96 C 48 102, 54 98, 60 94 C 66 98, 72 102, 78 96 C 88 86, 92 66, 90 50 C 88 32, 70 30, 60 36 Z"
        fill="#D23A32"
        {...o('#9A251F')}
      />
      <path d="M78 96 C 88 86, 92 66, 90 50 C 86 68, 84 84, 78 96 Z" fill="#AE2C25" opacity={0.65} />
      <path d="M60 40 C 56 60, 56 80, 60 94 M46 40 C 40 58, 40 80, 46 98" fill="none" {...o('#A82A24', 1.3)} opacity={0.7} />
      <Hi cx={40} cy={62} rx={4.5} ry={14} r={8} />
      <Hi cx={70} cy={54} rx={2.5} ry={6} r={10} op={0.25} />
      <Stem d="M60 36 C 60 28, 63 22, 69 19" w={4.5} color="#6E9A45" line="#3F6424" />
      <path d="M48 38 C 52 32, 68 32, 72 38 C 66 41, 54 41, 48 38 Z" fill="#5E8A35" {...o('#3F6424')} />
    </>
  ),

  mango: () => (
    <>
      <Shadow rx={32} cy={104} />
      <path
        d="M30 74 C 22 50, 40 26, 66 26 C 90 26, 100 50, 94 72 C 88 94, 60 102, 44 96 C 36 92, 32 82, 30 74 Z"
        fill="#F2A33A"
        {...o('#C27A22')}
      />
      <path d="M66 26 C 90 26, 100 50, 94 72 C 86 60, 74 42, 56 28 C 59 27, 62 26, 66 26 Z" fill="#E0603A" opacity={0.6} />
      <path d="M44 96 C 36 92, 32 82, 30 74 C 40 80, 48 86, 60 98 C 54 98, 48 97, 44 96 Z" fill="#A3B347" opacity={0.65} />
      <path d={dots([[50, 60], [62, 70], [72, 60], [58, 84], [76, 80]], 0.7)} fill="#F8CF86" />
      <Hi cx={46} cy={48} rx={5} ry={11} r={35} />
      <Stem d="M66 28 L 68 20" w={3} color="#6E5B2E" line="#4A3D1F" />
      <Leaf x={68} y={21} r={-12} s={1.35} fill="#5E8F3A" line="#3F6A26" />
    </>
  ),

  banana: () => (
    <>
      <Shadow rx={38} cy={100} />
      <path
        d="M24 44 C 22 76, 52 98, 88 86 C 96 83, 100 78, 98 74 C 70 82, 42 70, 34 42 C 32 36, 26 36, 24 44 Z"
        fill="#F3CF4E"
        {...o('#C29A2B')}
      />
      <path d="M24 44 C 22 76, 52 98, 88 86 C 60 90, 32 74, 24 44 Z" fill="#E0B53A" opacity={0.6} />
      <path d="M29 46 C 32 70, 56 86, 92 80" fill="none" {...o('#D2A932', 1.3)} opacity={0.8} />
      <path d="M38 54 C 46 68, 60 75, 76 77" fill="none" {...o(WHITE, 3)} opacity={0.35} />
      <circle cx={97.5} cy={77} r={2.4} fill="#5A4A2A" />
      <Stem d="M29 40 L 27 29" w={4.5} color="#8E7A44" line="#5E4F2A" />
    </>
  ),

  carrot: () => (
    <>
      <Shadow rx={30} cy={106} />
      <g transform="rotate(-25 60 64)">
        <path d="M60 38 C 52 26, 44 16, 40 6 C 50 12, 58 24, 60 38 Z" fill="#5E9440" {...o('#3F6C2A')} />
        <path d="M60 38 C 66 26, 76 16, 84 10 C 80 22, 70 30, 60 38 Z" fill="#5E9440" {...o('#3F6C2A')} />
        <path d="M60 38 C 57 24, 59 12, 63 2 C 68 14, 65 26, 60 38 Z" fill="#7DB055" {...o('#3F6C2A')} />
        <path
          d="M45 40 C 45 34, 75 34, 75 40 C 75 62, 66 88, 61 104 C 60.5 105.5, 59.5 105.5, 59 104 C 54 88, 45 62, 45 40 Z"
          fill="#EE7F2D"
          {...o('#BE5C17')}
        />
        <path d="M75 40 C 75 62, 66 88, 61 104 C 64 84, 70 60, 68 38 Z" fill="#D96A1E" opacity={0.6} />
        <path d="M48 52 Q 51 53.5 55 52 M66 60 Q 69 61.5 72 60 M50 70 Q 53 71.5 56 70 M62 80 Q 64.5 81.5 67 80 M56 90 Q 58 91 60 90" fill="none" {...o('#BE5C17', 1.2)} />
        <Hi cx={52} cy={58} rx={3} ry={12} r={8} />
      </g>
    </>
  ),

  courgette: () => (
    <>
      <Shadow rx={42} cy={98} />
      <g transform="rotate(-20 62 62)">
        <path
          d="M24 62 C 24 54, 34 51, 50 51 C 70 51, 88 53, 96 55 C 104 57, 106 67, 96 69 C 88 71, 70 73, 50 73 C 34 73, 24 70, 24 62 Z"
          fill="#5B8C3A"
          {...o('#3D6427')}
        />
        <path d="M30 57 C 50 54.5, 76 55, 96 57.5 M28 67 C 50 69, 76 68, 98 65.5 M27 62 C 52 62, 78 61.5, 102 61.5" fill="none" stroke="#97C06A" strokeWidth={1.6} strokeDasharray="6 3" strokeLinecap="round" opacity={0.85} />
        <path d="M40 55 C 56 53.5, 76 53.5, 90 55.5" fill="none" {...o(WHITE, 2.5)} opacity={0.3} />
        <path d="M101 58 L 111 56.5 L 112 64.5 L 102 66 Z" fill="#7A9A4A" {...o('#4D6A2E')} />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={14} cy={62} rx={6} ry={3.4} fill="#F2C14E" {...o('#C9961F', 1.1)} transform={`rotate(${a + 10} 20 62)`} />
        ))}
        <circle cx={20} cy={62} r={2.6} fill="#E0A42E" {...o('#C9961F', 1)} />
      </g>
    </>
  ),

  mealie: () => (
    <>
      <Shadow rx={32} cy={108} />
      <g transform="translate(0 3) rotate(-18 60 60)">
        <ellipse cx={60} cy={58} rx={18} ry={42} fill="#F2C94C" {...o('#C99A2A')} />
        <path d={MEALIE_COLS + MEALIE_ROWS} fill="none" {...o('#D7A836', 1.2)} />
        <Hi cx={53} cy={44} rx={3} ry={14} op={0.4} />
        <path d="M60 16 C 56 10, 58 6, 54 2 M60 16 C 62 10, 66 8, 66 3 M60 16 C 60 10, 60 6, 61 2" fill="none" {...o('#D7A85E', 1.2)} />
        <path d="M60 104 C 80 98, 92 74, 86 46 C 78 66, 70 86, 60 104 Z" fill="#84AA4C" {...o('#5E7F34')} />
        <path d="M60 104 C 40 98, 30 72, 36 42 C 44 64, 50 84, 60 104 Z" fill="#9BBF5E" {...o('#5E7F34')} />
        <path d="M44 62 C 47 76, 52 88, 58 98 M78 66 C 75 78, 70 88, 64 98" fill="none" {...o('#C4DB92', 1.1)} opacity={0.8} />
        <Stem d="M60 104 L 60 111" w={4} color="#8E9A4A" line="#5E6A2E" />
      </g>
    </>
  ),

  spanspek: () => (
    <>
      <Shadow rx={48} cy={104} cx={62} />
      <circle cx={50} cy={58} r={34} fill="#D9C28E" {...o('#A88E5C')} />
      <path d={SPANSPEK_NET} fill="none" {...o('#F3E8C8', 1.1)} opacity={0.9} />
      <path d="M84 58 A 34 34 0 0 1 24 80 C 48 92, 78 84, 82 46 Z" fill="#BFA670" opacity={0.5} />
      <Hi cx={36} cy={42} rx={9} ry={5} r={-30} />
      <Stem d="M50 25 L 51 20" w={3} color="#8E7A44" line="#5E4F2A" />
      <path d="M58 82 C 64 106, 106 106, 112 80 Z" fill="#CDB37A" {...o('#A88E5C')} />
      <path d="M61 82 C 67 100, 103 100, 109 80.8 Z" fill="#C7D58E" />
      <path d="M63.5 82 C 70 97, 100 97, 106.5 80.9 Z" fill="#F39A55" />
      <path d="M58 82 L 112 80" fill="none" {...o('#D9813F', 1.5)} />
      <path d={dots([[70, 83.2], [79, 83], [88, 82.6], [97, 82.2]], 1.3)} fill="#F3E2B8" />
      <Hi cx={84} cy={88} rx={12} ry={2} op={0.3} />
    </>
  ),

  cauliflower: () => (
    <>
      <Shadow rx={38} cy={104} />
      <path d="M58 102 C 30 100, 14 76, 20 50 C 34 56, 46 70, 58 102 Z" fill="#6E9F45" {...o('#4D7A30')} />
      <path d="M62 102 C 90 100, 106 76, 100 50 C 86 56, 74 70, 62 102 Z" fill="#5F9440" {...o('#4D7A30')} />
      <path d={blob(60, 58, 33, 27, 9, 3.4, 0.2)} fill="#F2EAD2" {...o('#C9B98F')} />
      <path
        d="M42 50 C 46 44, 54 42, 58 46 M62 44 C 68 40, 76 42, 80 50 M34 64 C 38 58, 46 56, 50 60 M52 62 C 56 56, 64 56, 68 62 M70 60 C 76 56, 84 58, 86 64"
        fill="none"
        {...o('#D3C29C', 1.3)}
      />
      <path d={dots([[46, 54], [56, 52], [66, 50], [74, 54], [40, 70], [60, 68], [78, 68]], 1.1)} fill="#E3D6B4" />
      <Hi cx={48} cy={44} rx={9} ry={4} r={-15} op={0.5} />
      <path d="M60 104 C 40 98, 26 86, 24 68 C 40 74, 52 86, 60 104 Z" fill="#84B456" {...o('#4D7A30')} />
      <path d="M60 104 C 80 98, 94 86, 96 68 C 80 74, 68 86, 60 104 Z" fill="#7AAB4E" {...o('#4D7A30')} />
      <path d="M58 101 C 48 92, 38 82, 30 72 M62 101 C 72 92, 82 82, 90 72" fill="none" {...o('#C8DCA0', 1.2)} />
    </>
  ),

  lettuce: () => (
    <>
      <Shadow rx={40} cy={103} />
      <path d={blob(60, 66, 39, 28, 11, 3.4, 0.3)} fill="#5F9440" {...o('#3F6C2A')} />
      <path d={blob(60, 63, 31, 23, 10, 3, 0.1)} fill="#7FB052" {...o('#4D7A30')} />
      <path d={blob(60, 60, 21.5, 16, 8, 2.6, 0.5)} fill="#A9D06C" {...o('#6E9F45')} />
      <path d={blob(60, 57, 11.5, 8.5, 6, 2, 0.2)} fill="#CDE59A" {...o('#8DBA5A', 1.2)} />
      <path d="M30 80 C 26 74, 24 68, 23 62 M90 80 C 94 74, 96 68, 97 62 M44 90 C 40 86, 36 82, 34 78 M76 90 C 80 86, 84 82, 86 78" fill="none" {...o('#A9D06C', 1.2)} opacity={0.8} />
      <path d="M60 72 L 60 84 M48 70 C 46 74, 44 78, 40 80 M72 70 C 74 74, 76 78, 80 80" fill="none" {...o('#CDE59A', 1.1)} opacity={0.8} />
      <Hi cx={46} cy={50} rx={8} ry={3.5} r={-20} />
    </>
  ),

  cucumber: () => (
    <>
      <Shadow rx={46} cy={104} />
      <g transform="rotate(-32 60 62)">
        <path
          d="M10 62 C 10 55, 18 53, 30 53 L 92 53 C 104 53, 110 57, 110 62 C 110 67, 104 71, 92 71 L 30 71 C 18 71, 10 69, 10 62 Z"
          fill="#3F6E2E"
          {...o('#2B4E1F')}
        />
        <path d="M18 58 L 102 58 M16 66 L 104 66" fill="none" stroke="#6E9A4A" strokeWidth={1.6} strokeDasharray="10 4" strokeLinecap="round" opacity={0.8} />
        <path
          d={dots([[24, 61], [36, 56], [46, 63], [58, 57], [68, 64], [80, 56], [90, 62], [100, 57], [32, 68], [74, 69]], 0.9)}
          fill="#A7C77A"
        />
        <path d="M24 55.5 L 96 55.5" fill="none" {...o(WHITE, 2.4)} opacity={0.3} />
        <Stem d="M10 62 L 4 61" w={3} color="#7A8A4A" line="#4A5A2A" />
        <circle cx={109.5} cy={62} r={2} fill="#D9C26A" />
      </g>
      <circle cx={84} cy={88} r={13} fill="#3F6E2E" {...o('#2B4E1F')} />
      <circle cx={84} cy={88} r={11} fill="#DCEBB0" />
      <circle cx={84} cy={88} r={6} fill="#C3DB88" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx={84} cy={84} rx={1} ry={1.8} fill="#F4F2D8" transform={`rotate(${a} 84 88)`} />
      ))}
      <Hi cx={78} cy={84} rx={3} ry={1.6} r={-30} op={0.5} />
    </>
  ),

  brinjal: () => (
    <>
      <Shadow rx={30} cy={104} />
      <path
        d="M54 36 C 40 40, 30 56, 32 74 C 34 94, 52 104, 70 100 C 90 96, 96 76, 88 60 C 82 48, 76 40, 66 34 C 62 32, 58 34, 54 36 Z"
        fill="#5B3A6B"
        {...o('#3E2649')}
      />
      <path d="M70 100 C 90 96, 96 76, 88 60 C 88 80, 78 94, 56 101 C 60 101.5, 65 101, 70 100 Z" fill="#45284F" opacity={0.7} />
      <Hi cx={44} cy={70} rx={4.5} ry={16} r={15} op={0.38} />
      <Hi cx={52} cy={92} rx={2.5} ry={2} op={0.4} />
      <Stem d="M62 32 C 62 24, 66 18, 72 14" w={4} color="#7A9A4A" line="#4D6A2E" />
      <path
        d="M46 42 C 50 34, 56 30, 62 30 C 70 30, 78 36, 80 44 C 74 40, 72 46, 66 42 C 62 48, 58 42, 54 48 C 52 42, 48 46, 46 42 Z"
        fill="#6E9A45"
        {...o('#4D7330')}
      />
    </>
  ),

  butternut: () => (
    <>
      <Shadow rx={28} cy={106} />
      <g transform="rotate(-10 60 60)">
        <path
          d="M54 22 C 54 18, 66 18, 66 22 C 68 36, 70 46, 74 54 C 90 62, 92 90, 76 100 C 68 105, 52 105, 44 100 C 28 90, 30 62, 46 54 C 50 46, 52 36, 54 22 Z"
          fill="#E9B46C"
          {...o('#B8823E')}
        />
        <path d="M74 54 C 90 62, 92 90, 76 100 C 84 86, 84 66, 70 57 Z" fill="#D69A50" opacity={0.6} />
        <path d="M60 24 C 58 50, 56 80, 58 101 M64 26 C 66 50, 74 76, 72 100" fill="none" {...o('#D49A50', 1.1)} opacity={0.55} />
        <path d="M46 56 C 52 62, 68 62, 74 56" fill="none" {...o('#D49A50', 1.2)} opacity={0.5} />
        <Hi cx={56.5} cy={38} rx={2.4} ry={10} />
        <Hi cx={44} cy={78} rx={4} ry={9} r={8} />
        <circle cx={60} cy={100} r={2} fill="#B8823E" />
        <path d="M56 22 L 55 13 L 65 13 L 64 22 Z" fill="#8A7A4A" {...o('#5E522E')} />
        <ellipse cx={60} cy={13} rx={5} ry={1.8} fill="#A89660" {...o('#5E522E', 1)} />
      </g>
    </>
  ),

  cabbage: () => (
    <>
      <Shadow rx={34} cy={104} />
      <circle cx={60} cy={64} r={34} fill="#BAD69C" {...o('#7A9E5E')} />
      <path d="M30 60 C 36 40, 60 32, 86 44 M40 46 C 50 54, 70 54, 82 48" fill="none" {...o('#7A9E5E', 1.3)} />
      <Hi cx={50} cy={40} rx={10} ry={4} r={-12} op={0.4} />
      <path d="M58 100 C 30 98, 20 70, 32 46 C 40 62, 50 80, 58 100 Z" fill="#94BF72" {...o('#6E9455')} />
      <path d="M62 100 C 90 98, 100 70, 88 46 C 80 62, 70 80, 62 100 Z" fill="#86B266" {...o('#6E9455')} />
      <path d="M60 102 C 44 94, 40 72, 48 56 C 56 53, 64 53, 72 56 C 80 72, 76 94, 60 102 Z" fill="#A6CC82" {...o('#6E9455')} />
      <path d="M60 99 L 60 58 M60 90 L 51 71 M60 90 L 69 71 M60 78 L 53 64 M60 78 L 67 64" fill="none" {...o('#E2EFCF', 1.2)} />
      <path d="M55 97 C 46 84, 38 66, 34 52 M65 97 C 74 84, 82 66, 86 52" fill="none" {...o('#D0E4B8', 1.1)} />
    </>
  ),

  coconut: () => (
    <>
      <Shadow rx={48} cy={104} cx={64} />
      <circle cx={46} cy={56} r={30} fill="#7A5434" {...o('#553A22')} />
      <path d="M76 56 A 30 30 0 0 1 24 76 C 44 88, 70 80, 74 44 Z" fill="#664428" opacity={0.6} />
      <path
        d="M30 40 l3 -2 M36 33 l3 -1 M50 30 l3 1 M60 36 l2 2 M66 46 l2 3 M70 58 l1 3 M24 56 l-1 3 M30 70 l1 3 M40 78 l3 1 M44 40 l2 2 M56 50 l2 1 M34 60 l2 2 M50 64 l2 2 M60 62 l3 0 M62 72 l2 -2"
        fill="none"
        {...o('#A47C54', 1.2)}
      />
      <path d={dots([[38, 46], [46, 42], [45, 51]], 2.6)} fill="#3E2A18" />
      <Hi cx={34} cy={40} rx={7} ry={4} r={-35} op={0.25} />
      <path d="M56 80 C 56 104, 108 104, 108 80 Z" fill="#7A5434" {...o('#553A22')} />
      <path d="M62 88 l3 2 M72 94 l3 1 M86 96 l3 0 M98 92 l3 -2 M104 85 l2 -2" fill="none" {...o('#A47C54', 1.2)} />
      <ellipse cx={82} cy={80} rx={26} ry={8} fill="#F7F2E6" {...o('#553A22')} />
      <ellipse cx={82} cy={81} rx={20} ry={5.2} fill="#E6DCC6" />
      <Hi cx={70} cy={78} rx={5} ry={1.4} op={0.6} />
    </>
  ),

  bananaBunch: () => (
    <>
      <Shadow rx={40} cy={104} />
      <BananaPiece transform="translate(60 30) scale(-0.85 0.85) rotate(-6)" fill="#EAC546" />
      <BananaPiece transform="translate(60 30) scale(0.85) rotate(-6)" fill="#EAC546" />
      <BananaPiece transform="translate(60 30) scale(-0.85 0.85) rotate(20)" />
      <BananaPiece transform="translate(60 30) scale(0.85) rotate(20)" />
      <BananaPiece transform="translate(60 30) scale(0.85) rotate(45)" fill="#F5D65E" />
      <path d="M54 31 L 55.5 16 L 64.5 16 L 66 31 Z" fill="#8E7A44" {...o('#5E4F2A')} />
      <path d="M54.5 27 L 65.5 27" fill="none" {...o('#6E5B2E', 1.4)} />
      <ellipse cx={60} cy={16} rx={5} ry={2} fill="#6E5B2E" />
    </>
  ),

  pineapple: () => (
    <>
      <Shadow rx={28} cy={107} />
      <path d="M60 50 C 54 36, 48 22, 44 10 C 54 22, 60 36, 62 50 Z" fill="#4F8040" {...o('#3F6A2C')} />
      <path d="M60 50 C 66 36, 74 24, 82 16 C 78 30, 70 42, 64 50 Z" fill="#4F8040" {...o('#3F6A2C')} />
      <path d="M60 50 C 52 40, 40 30, 30 26 C 40 36, 48 44, 54 52 Z" fill="#6E9F4A" {...o('#3F6A2C')} />
      <path d="M60 50 C 70 42, 82 34, 92 32 C 82 40, 72 48, 64 52 Z" fill="#6E9F4A" {...o('#3F6A2C')} />
      <path d="M60 50 C 57 34, 60 20, 64 6 C 69 20, 66 36, 62 50 Z" fill="#7DAE55" {...o('#3F6A2C')} />
      <ellipse cx={60} cy={75} rx={24} ry={29} fill="#E2A83E" {...o('#A9741F')} />
      <path d={PINE_LINES} fill="none" {...o('#B57E24', 1.2)} />
      <path d={dots(PINE_EYES, 1.2)} fill="#8A5A1A" />
      <path d="M84 75 A 24 29 0 0 1 40 92 C 60 100, 80 90, 82 62 Z" fill="#C98A28" opacity={0.45} />
      <Hi cx={49} cy={66} rx={4.5} ry={12} r={10} />
    </>
  ),

  chard: () => (
    <>
      <Shadow rx={24} cy={106} />
      <Stem d="M56 104 C 54 88, 46 72, 40 58" w={4} color="#C8423C" line="#8E2A26" />
      <Stem d="M64 104 C 66 88, 74 72, 80 58" w={4} color="#E8B83A" line="#A9801F" />
      <Stem d="M60 104 C 60 88, 60 70, 60 52" w={4.4} color="#EEDFD0" line="#B5A08C" />
      <ChardLeaf x={40} y={60} r={-28} s={0.82} stem="#C8423C" fill="#3F7A3A" />
      <ChardLeaf x={80} y={60} r={28} s={0.82} stem="#E8B83A" fill="#3F7A3A" />
      <ChardLeaf x={60} y={54} r={0} s={0.88} stem="#EEDFD0" fill="#4F8C45" />
      <path d="M50 90 Q 60 95 70 90" fill="none" {...o('#A88B55', 4.6)} />
      <path d="M50 90 Q 60 95 70 90" fill="none" {...o('#D6B87A', 2.6)} />
    </>
  ),

  honeydew: () => (
    <>
      <Shadow rx={50} cy={104} />
      <ellipse cx={64} cy={56} rx={36} ry={30} fill="#D3E2A6" {...o('#9DB06E')} />
      <path d="M100 56 A 36 30 0 0 1 36 76 C 60 90, 94 80, 98 44 Z" fill="#BCCE88" opacity={0.6} />
      <path d="M40 50 C 46 40, 56 34, 66 32 M44 64 C 50 52, 62 44, 76 42" fill="none" {...o('#E9F1CC', 1.3)} opacity={0.9} />
      <Hi cx={48} cy={40} rx={10} ry={5} r={-25} />
      <Stem d="M64 27 L 65 22" w={3} color="#A9A46A" line="#7A7646" />
      <path d="M8 82 C 14 106, 56 106, 62 80 Z" fill="#C9D89A" {...o('#9DB06E')} />
      <path d="M11 82 C 17 100, 53 100, 59 80.8 Z" fill="#E9F1C8" />
      <path d="M13.5 82 C 20 97, 50 97, 56.5 80.9 Z" fill="#B5DC8E" />
      <path d="M8 82 L 62 80" fill="none" {...o('#8FBF6A', 1.5)} />
      <path d={dots([[20, 83.2], [29, 83], [38, 82.6], [47, 82.2]], 1.3)} fill="#EDE3C4" />
      <Hi cx={34} cy={88} rx={12} ry={2} op={0.35} />
    </>
  ),

  papaya: () => (
    <>
      <Shadow rx={44} cy={100} />
      <g transform="rotate(-18 60 62)">
        <path d={PAPAYA} fill="#9DBA4C" {...o('#6E8A2E')} />
        <path d={PAPAYA} fill="#F6B05A" transform="translate(58 63) scale(0.92) translate(-58 -63)" />
        <path d={PAPAYA} fill="#EE8A4A" transform="translate(58 63) scale(0.86) translate(-58 -63)" />
        <path
          d="M28 63 C 28 54, 40 50, 56 52 C 70 54, 84 58, 88 63 C 84 68, 70 72, 56 74 C 40 76, 28 72, 28 63 Z"
          fill="#E0683E"
        />
        <path
          d={dots(
            [[34, 62], [40, 57], [40, 67], [47, 61], [48, 69], [54, 56], [55, 64], [56, 71], [62, 59], [63, 67], [70, 62], [72, 67], [78, 62], [46, 54]],
            2.4,
          )}
          fill="#2F2A26"
        />
        <path
          d={dots(
            [[33.2, 61.2], [39.2, 56.2], [39.2, 66.2], [46.2, 60.2], [47.2, 68.2], [53.2, 55.2], [54.2, 63.2], [55.2, 70.2], [61.2, 58.2], [62.2, 66.2], [69.2, 61.2], [71.2, 66.2], [77.2, 61.2]],
            0.7,
          )}
          fill={WHITE}
          opacity={0.6}
        />
        <Hi cx={40} cy={47} rx={12} ry={2.5} r={-6} op={0.35} />
        <Stem d="M104 65 L 109 65" w={3} color="#7A8A3A" line="#4F5E22" />
      </g>
    </>
  ),

  leek: () => (
    <>
      <Shadow rx={30} cx={64} cy={107} />
      <g transform="rotate(-30 60 60)">
        <path d="M54 104 L 50 112 M57 105 L 55 113 M60 105 L 60 114 M63 105 L 65 113 M66 104 L 70 111" fill="none" {...o('#BFAE84', 1.2)} />
        <path d="M52 44 C 46 30, 38 20, 30 12 C 40 16, 52 26, 60 42 Z" fill="#4F8A4A" {...o('#356634')} />
        <path d="M60 42 C 68 28, 80 18, 92 14 C 84 22, 72 32, 68 46 Z" fill="#4F8A4A" {...o('#356634')} />
        <path d="M53 44 C 53 30, 56 16, 60 2 C 64 16, 67 30, 67 44 Z" fill="#6FA35A" {...o('#356634')} />
        <path d="M52 62 L 52 100 C 52 106, 68 106, 68 100 L 68 62 Z" fill="#F2EFDF" {...o('#BDB592')} />
        <path d="M52 40 L 68 40 L 68 66 C 62 69, 58 69, 52 66 Z" fill="#C5DA92" {...o('#8FAE5E')} />
        <path d="M56 72 L 56 100 M60 71 L 60 102 M64 72 L 64 100" fill="none" {...o('#DCD6BC', 1)} />
        <path d="M55 46 L 55 64" fill="none" {...o('#E2EDC2', 1.6)} opacity={0.8} />
        <path d="M55 74 L 55 98" fill="none" {...o(WHITE, 2.4)} opacity={0.6} />
      </g>
    </>
  ),

  pumpkin: () => (
    <>
      <Shadow rx={40} cy={102} />
      <Leaf x={60} y={40} r={-160} s={1.2} fill="#6E9F45" line="#4D7330" />
      <ellipse cx={44} cy={70} rx={24} ry={28} fill="#DA7128" {...o('#A8521A')} />
      <ellipse cx={76} cy={70} rx={24} ry={28} fill="#DA7128" {...o('#A8521A')} />
      <ellipse cx={60} cy={70} rx={19} ry={30} fill="#EE8A36" {...o('#A8521A')} />
      <path d="M60 44 C 57 60, 57 82, 60 98" fill="none" {...o('#D9732A', 1.3)} opacity={0.7} />
      <Hi cx={53} cy={58} rx={3} ry={11} r={5} />
      <Hi cx={32} cy={64} rx={2.5} ry={8} r={12} op={0.28} />
      <Stem d="M60 44 C 59 36, 60 30, 64 24" w={5} color="#8E9A4A" line="#5E6A2E" />
      <path d="M64 32 C 72 28, 78 32, 74 36 C 71 38, 69 34, 72 33" fill="none" {...o('#7FA650', 1.3)} />
    </>
  ),

  miniWatermelon: () => (
    <>
      <Shadow rx={28} cy={102} />
      <path d="M66 30 C 74 26, 80 30, 76 34 C 73 36, 71 32, 74 31" fill="none" {...o('#6E9F45', 1.3)} />
      <Leaf x={62} y={34} r={-160} s={1.1} fill="#6E9F45" line="#4D7330" />
      <circle cx={60} cy={66} r={30} fill="#86B455" />
      <path d={MINI_MELON_STRIPES} fill="none" {...o('#3F6E2E', 4.2)} />
      <circle cx={60} cy={66} r={30} fill="none" {...o('#3A6129')} />
      <Hi cx={46} cy={52} rx={8} ry={5} r={-35} />
      <Stem d="M60 37 C 60 32, 61 29, 64 27" w={3} color="#7A8A4A" line="#4A5A2A" />
    </>
  ),

  watermelon: () => (
    <>
      <Shadow rx={52} cy={104} cx={60} />
      <ellipse cx={54} cy={54} rx={42} ry={32} fill="#7FAE4A" />
      <path d={WATERMELON_STRIPES} fill="none" {...o('#3A6A2A', 5)} />
      <ellipse cx={54} cy={54} rx={42} ry={32} fill="none" {...o('#2F5622')} />
      <Hi cx={36} cy={36} rx={14} ry={5} r={-18} />
      <Stem d="M12 54 L 7 52" w={3} color="#7A8A4A" line="#4A5A2A" />
      <path d="M60 78 A 26 26 0 0 0 112 78 Z" fill="#3F7A35" {...o('#2B5A26')} />
      <path d="M62.5 78 A 23.5 23.5 0 0 0 109.5 78 Z" fill="#EAF2D4" />
      <path d="M65 78 A 21 21 0 0 0 107 78 Z" fill="#E2504E" />
      <path d="M60 78 L 112 78" fill="none" {...o('#C23E3D', 1.5)} />
      {(
        [
          [72, 84, 20], [80, 90, 10], [92, 90, -10], [100, 84, -20], [86, 96, 0], [86, 83, 0],
        ] as const
      ).map(([x, y, r]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={1.3} ry={2.3} fill="#2F2A26" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <Hi cx={78} cy={81} rx={9} ry={1.6} op={0.4} />
    </>
  ),
};

/** Every ArtKey, in growth order. */
export const ART_KEYS: ArtKey[] = Object.keys(ART) as ArtKey[];

export function BabySizeArt({ art, className, title }: { art: ArtKey; className?: string; title?: string }) {
  const draw = ART[art] ?? ART.pea;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const glowId = `bs-glow-${uid}`;
  const shadowId = `bs-sh-${uid}`;
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <radialGradient id={glowId} cx="50%" cy="54%" r="50%">
          <stop offset="0%" stopColor="#FF9EBB" stopOpacity="0.18" />
          <stop offset="62%" stopColor="#FFE8EF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFE8EF" stopOpacity="0" />
        </radialGradient>
        <filter id={shadowId} x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#D92659" floodOpacity="0.12" />
        </filter>
      </defs>
      <circle cx={60} cy={64} r={50} fill={`url(#${glowId})`} />
      <g filter={`url(#${shadowId})`}>{draw()}</g>
    </svg>
  );
}
