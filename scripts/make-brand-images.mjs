// Draws the brand icons and the default share image from the still frame of the official logo
// (public/brand/idp-pass-logo.svg, RENK-IDPASS.md section 4). Drawn as a picture, the file never runs
// its script, so it shows its still brand view "idpass". The file itself is only read, never changed.
// Output in public/brand/: icon-192.png, icon-512.png, apple-touch-icon.png (180 px), favicon-48.png
// and og-default.png (1200 x 630).
// Usage: node scripts/make-brand-images.mjs (run again when the official logo file changes).
import { mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const OUT = new URL('../public/brand/', import.meta.url);
mkdirSync(OUT, { recursive: true });
const LOGO = readFileSync(new URL('idp-pass-logo.svg', OUT));
// The logo is drawn for a dark surface: the navy ground of tokens.css (--c-logo-ground).
const NAVY = '#141829';
// Canvas of the logo file: viewBox -210 -80 420 160.
const CANVAS = { width: 420, height: 160 };
// Ink box of the still frame inside that canvas, and the box of its first letters "idp" alone
// (used where the whole name would be too small to read, the 48 px favicon).
const INK = { left: 56, top: 31, width: 308, height: 98 };
const FIRST_WORD = { left: 56, top: 31, width: 151, height: 98 };

// The still frame, cut to a box of the canvas and scaled to the wanted width.
async function still(box, width) {
  const scale = width / box.width;
  const full = await sharp(LOGO, { density: 72 * scale * 2 })
    .resize(Math.round(CANVAS.width * scale), Math.round(CANVAS.height * scale))
    .png()
    .toBuffer();
  return sharp(full)
    .extract({ left: Math.round(box.left * scale), top: Math.round(box.top * scale), width: Math.round(box.width * scale), height: Math.round(box.height * scale) })
    .toBuffer();
}

// A navy square or rectangle with the logo in its middle, taking the given share of the width.
async function draw(name, width, height, box, share) {
  const art = await still(box, Math.round(width * share));
  const meta = await sharp(art).metadata();
  await sharp({ create: { width, height, channels: 4, background: NAVY } })
    .composite([{ input: art, left: Math.round((width - meta.width) / 2), top: Math.round((height - meta.height) / 2) }])
    .png({ compressionLevel: 9 })
    .toFile(new URL(name, OUT).pathname);
}

// App icons keep the whole name inside the safe zone of a maskable icon (the middle 80 %).
await draw('icon-192.png', 192, 192, INK, 0.76);
await draw('icon-512.png', 512, 512, INK, 0.76);
await draw('apple-touch-icon.png', 180, 180, INK, 0.8);
await draw('favicon-48.png', 48, 48, FIRST_WORD, 0.86);
await draw('og-default.png', 1200, 630, INK, 0.66);
console.log('Brand images written to public/brand/ from the still frame of idp-pass-logo.svg.');
