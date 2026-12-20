// Generates the Sunbloom sunflower icon set (SVG + PNG) into /public.
// Run once with `npm run icons`; the resulting files are committed so CI does not need sharp.
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
mkdirSync(out, { recursive: true });

const CREAM = '#FFFDF7';
const r2 = (n) => Math.round(n * 100) / 100;

/** One petal pointing up from (cx, cy), rotated by `deg`. */
function petal(cx, cy, inner, outer, width, deg, fill, stroke) {
  const tipY = cy - outer;
  const baseY = cy - inner;
  const midY = cy - (inner + outer) / 2;
  const d = `M ${cx} ${r2(baseY)} C ${r2(cx - width)} ${r2(midY + width * 0.6)}, ${r2(cx - width * 0.7)} ${r2(tipY + width * 0.6)}, ${cx} ${r2(tipY)} C ${r2(cx + width * 0.7)} ${r2(tipY + width * 0.6)}, ${r2(cx + width)} ${r2(midY + width * 0.6)}, ${cx} ${r2(baseY)} Z`;
  const vein = `M ${cx} ${r2(baseY - 2)} L ${cx} ${r2(tipY + outer * 0.12)}`;
  return `<g transform="rotate(${r2(deg)} ${cx} ${cy})"><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/><path d="${vein}" stroke="${stroke}" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round" fill="none"/></g>`;
}

/** Fibonacci-spiral seed pattern for the disc. */
function seeds(cx, cy, radius, count) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  let s = '';
  for (let i = 1; i < count; i++) {
    const r = radius * Math.sqrt(i / count);
    const a = i * golden;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    const size = 1.6 + 2.2 * (r / radius);
    const fill = i % 3 === 0 ? '#8A5A2B' : '#5A3B22';
    s += `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(size)}" fill="${fill}"/>`;
  }
  return s;
}

/**
 * Build the sunflower artwork on a 512 canvas.
 * @param {number} scale - flower scale relative to the canvas (maskable icons need a smaller safe zone)
 * @param {boolean} rounded - rounded-square background (favicon) vs full bleed (iOS/Android mask it)
 */
function sunflowerSVG({ scale = 1, rounded = false, background = true } = {}) {
  const cx = 256;
  const cy = 244;
  let petals = '';
  const n = 16;
  for (let i = 0; i < n; i++) {
    petals += petal(cx, cy, 70, 196, 34, (360 / n) * i + 360 / n / 2, '#E5A00D', '#B97C08');
  }
  for (let i = 0; i < n; i++) {
    petals += petal(cx, cy, 64, 178, 32, (360 / n) * i, '#F2B705', '#C98E06');
  }
  const leaves = `
    <path d="M256 420 C 256 446, 256 470, 256 512" stroke="#4E6B4A" stroke-width="18" stroke-linecap="round" fill="none"/>
    <path d="M256 468 C 214 440, 168 446, 140 470 C 176 494, 222 492, 256 468 Z" fill="#5C7A58" stroke="#46613F" stroke-width="3" stroke-linejoin="round"/>
    <path d="M256 468 C 220 466, 186 466, 150 470" stroke="#46613F" stroke-opacity="0.6" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const disc = `
    <circle cx="${cx}" cy="${cy}" r="86" fill="#362B22"/>
    <circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="#2A2019" stroke-width="4"/>
    ${seeds(cx, cy, 78, 150)}
    <ellipse cx="${cx - 26}" cy="${cy - 34}" rx="26" ry="14" fill="#FFFFFF" fill-opacity="0.12" transform="rotate(-30 ${cx - 26} ${cy - 34})"/>`;
  const bg = background
    ? rounded
      ? `<rect width="512" height="512" rx="112" fill="${CREAM}"/>`
      : `<rect width="512" height="512" fill="${CREAM}"/>`
    : '';
  const glow = `<circle cx="${cx}" cy="${cy}" r="230" fill="#F2B705" fill-opacity="0.10"/>`;
  const t = (1 - scale) * 256;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  ${bg}
  <g transform="translate(${r2(t)} ${r2(t)}) scale(${scale})">
    ${glow}
    ${leaves}
    ${petals}
    ${disc}
  </g>
</svg>`;
}

const fullBleed = sunflowerSVG({ scale: 0.86 });
const maskable = sunflowerSVG({ scale: 0.66 });
const favicon = sunflowerSVG({ scale: 0.92, rounded: true });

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

console.log('Sunflower icons written to', out);
