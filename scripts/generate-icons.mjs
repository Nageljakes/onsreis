// Generates the Sunbloom Soft-Blush 3D claymorphic blossom icon set (SVG + PNG) into /public.
// Run with `npm run icons`; the resulting files are committed so CI does not need sharp.
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(out, { recursive: true });

const BLUSH_BG = '#FFF5F8';
const r2 = (n) => Math.round(n * 100) / 100;

/** One plump 3D clay petal pointing up from (cx, cy), rotated by `deg`. */
function clayPetal(cx, cy, inner, outer, width, deg, gradId) {
  const tipY = cy - outer;
  const baseY = cy - inner;
  const midY = cy - (inner + outer) / 2;
  const d = `M ${cx} ${r2(baseY)} C ${r2(cx - width)} ${r2(midY + width * 0.55)}, ${r2(cx - width * 0.78)} ${r2(tipY + width * 0.45)}, ${cx} ${r2(tipY)} C ${r2(cx + width * 0.78)} ${r2(tipY + width * 0.45)}, ${r2(cx + width)} ${r2(midY + width * 0.55)}, ${cx} ${r2(baseY)} Z`;
  return `<g transform="rotate(${r2(deg)} ${cx} ${cy})">
    <path d="${d}" fill="url(#${gradId})" />
    <ellipse cx="${r2(cx - width * 0.22)}" cy="${r2(midY - 4)}" rx="${r2(width * 0.22)}" ry="${r2((outer - inner) * 0.26)}" fill="#FFFFFF" fill-opacity="0.32" transform="rotate(-12 ${r2(cx - width * 0.22)} ${r2(midY - 4)})"/>
  </g>`;
}

/** Build the 3D claymorphic blossom artwork on a 512 canvas. */
function blossomSVG({ scale = 1, rounded = false, background = true } = {}) {
  const cx = 256;
  const cy = 246;
  let outerPetals = '';
  let innerPetals = '';
  const nOuter = 8;
  for (let i = 0; i < nOuter; i++) {
    outerPetals += clayPetal(cx, cy, 46, 198, 66, (360 / nOuter) * i + 22.5, 'petalRose');
  }
  const nInner = 8;
  for (let i = 0; i < nInner; i++) {
    innerPetals += clayPetal(cx, cy, 42, 162, 52, (360 / nInner) * i, 'petalPeach');
  }
  const leaves = `
    <path d="M256 410 C 256 444, 256 472, 256 516" stroke="url(#stemEmerald)" stroke-width="24" stroke-linecap="round" fill="none"/>
    <path d="M254 468 C 206 432, 152 438, 124 468 C 164 498, 218 496, 254 468 Z" fill="url(#leafEmerald)"/>
    <path d="M258 476 C 300 448, 344 452, 370 476 C 336 502, 288 498, 258 476 Z" fill="url(#leafEmerald2)"/>
    <ellipse cx="182" cy="458" rx="22" ry="7" fill="#FFFFFF" fill-opacity="0.32" transform="rotate(-12 182 458)"/>`;
  const disc = `
    <circle cx="${cx}" cy="${cy + 10}" r="76" fill="#C92A54" fill-opacity="0.18"/>
    <circle cx="${cx}" cy="${cy}" r="76" fill="url(#discClay)"/>
    <ellipse cx="${cx - 24}" cy="${cy - 30}" rx="28" ry="15" fill="#FFFFFF" fill-opacity="0.52" transform="rotate(-26 ${cx - 24} ${cy - 30})"/>
    <circle cx="${cx - 26}" cy="${cy + 2}" r="10" fill="#2A1820"/>
    <circle cx="${cx + 26}" cy="${cy + 2}" r="10" fill="#2A1820"/>
    <circle cx="${cx - 29}" cy="${cy - 2}" r="3.5" fill="#FFFFFF"/>
    <circle cx="${cx + 23}" cy="${cy - 2}" r="3.5" fill="#FFFFFF"/>
    <ellipse cx="${cx - 42}" cy="${cy + 17}" rx="12" ry="7" fill="#FF4D79" fill-opacity="0.35"/>
    <ellipse cx="${cx + 42}" cy="${cy + 17}" rx="12" ry="7" fill="#FF4D79" fill-opacity="0.35"/>
    <path d="M ${cx - 12} ${cy + 18} Q ${cx} ${cy + 30} ${cx + 12} ${cy + 18}" fill="none" stroke="#2A1820" stroke-width="5.5" stroke-linecap="round"/>`;
  const bg = background
    ? rounded
      ? `<rect width="512" height="512" rx="118" fill="url(#bgBlush)"/>`
      : `<rect width="512" height="512" fill="url(#bgBlush)"/>`
    : '';
  const glow = `<circle cx="${cx}" cy="${cy}" r="236" fill="url(#auraPink)"/>`;
  const t = (1 - scale) * 256;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <radialGradient id="bgBlush" cx="35%" cy="22%" r="85%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="55%" stop-color="${BLUSH_BG}"/>
      <stop offset="100%" stop-color="#FFE4EC"/>
    </radialGradient>
    <radialGradient id="auraPink" cx="50%" cy="46%" r="50%">
      <stop offset="0%" stop-color="#FF4D79" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#FF4D79" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="petalRose" x1="25%" y1="0%" x2="75%" y2="100%">
      <stop offset="0%" stop-color="#FF88A8"/>
      <stop offset="48%" stop-color="#FF4D79"/>
      <stop offset="100%" stop-color="#DE2C5E"/>
    </linearGradient>
    <linearGradient id="petalPeach" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#FFD0DC"/>
      <stop offset="55%" stop-color="#FF9EB8"/>
      <stop offset="100%" stop-color="#F45B84"/>
    </linearGradient>
    <radialGradient id="discClay" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FFF4B8"/>
      <stop offset="52%" stop-color="#FFD166"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </radialGradient>
    <linearGradient id="stemEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="55%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="leafEmerald" x1="10%" y1="0%" x2="90%" y2="100%">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="50%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
    <linearGradient id="leafEmerald2" x1="90%" y1="0%" x2="10%" y2="100%">
      <stop offset="0%" stop-color="#4ADE80"/>
      <stop offset="100%" stop-color="#16A34A"/>
    </linearGradient>
  </defs>
  ${bg}
  <g transform="translate(${r2(t)} ${r2(t)}) scale(${scale})">
    ${glow}
    ${leaves}
    ${outerPetals}
    ${innerPetals}
    ${disc}
  </g>
</svg>`;
}

const fullBleed = blossomSVG({ scale: 0.86 });
const maskable = blossomSVG({ scale: 0.66 });
const favicon = blossomSVG({ scale: 0.92, rounded: true });

writeFileSync(join(out, 'sunflower.svg'), fullBleed);
writeFileSync(join(out, 'favicon.svg'), favicon);

const render = (svg, size, file) =>
  sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toFile(join(out, file));

await Promise.all([
  render(fullBleed, 180, 'apple-touch-icon.png'),
  render(fullBleed, 192, 'icon-192.png'),
  render(fullBleed, 512, 'icon-512.png'),
  render(maskable, 512, 'icon-maskable-512.png'),
  render(favicon, 32, 'favicon-32.png'),
]);

console.log('Soft Blush 3D claymorphic icons written to', out);
