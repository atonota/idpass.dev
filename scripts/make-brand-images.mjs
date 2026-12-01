// Draws the brand icons and the default share image from the logo colours (no text in the images):
// public/brand/icon-192.png, icon-512.png, apple-touch-icon.png (180 px) and og-default.png
// (1200 x 630). Usage: node scripts/make-brand-images.mjs (run again only if the brand colours change).
import { mkdirSync } from 'node:fs';
import sharp from 'sharp';

const OUT = new URL('../public/brand/', import.meta.url);
mkdirSync(OUT, { recursive: true });
// Colours of the logo (idpass-ortak/tokens.css): navy ground and the soft pastels.
const NAVY = '#141829';
const PASTELS = ['#f7a8a2', '#f7e39a', '#aee5a0', '#9adde3', '#a9b8f5', '#e3aeeb'];

// The favicon drawing: a rounded navy square with four pastel squares.
const icon = (size, radius) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${radius}" fill="${NAVY}"/>
  <rect x="7" y="7" width="8" height="8" rx="2" fill="${PASTELS[0]}"/>
  <rect x="17" y="7" width="8" height="8" rx="2" fill="${PASTELS[2]}"/>
  <rect x="7" y="17" width="8" height="8" rx="2" fill="${PASTELS[3]}"/>
  <rect x="17" y="17" width="8" height="8" rx="2" fill="${PASTELS[5]}"/>
</svg>`;

// The share image: navy ground with the six pastel squares in a row, as in the site's hero.
const share = () => {
  const size = 96;
  const gap = 28;
  const total = PASTELS.length * size + (PASTELS.length - 1) * gap;
  const x0 = (1200 - total) / 2;
  const squares = PASTELS.map((c, i) => `<rect x="${x0 + i * (size + gap)}" y="${(630 - size) / 2}" width="${size}" height="${size}" rx="20" fill="${c}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="${NAVY}"/>${squares}</svg>`;
};

const png = (svg, name) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL(name, OUT).pathname);
await png(icon(192, 0), 'icon-192.png');
await png(icon(512, 0), 'icon-512.png');
await png(icon(180, 0), 'apple-touch-icon.png');
await png(share(), 'og-default.png');
console.log('Brand images written to public/brand/.');
