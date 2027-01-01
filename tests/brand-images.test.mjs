import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';

// Check the actual ink, since a valid image can still contain overlapping glyphs.
for (const file of ['og-default.png', 'favicon-48.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'idp-pass-logo.svg']) {
  test(`${file} has a centred, full-width mark`, async () => {
    const source = readFileSync(new URL('../public/brand/' + file, import.meta.url));
    const { data, info: { width } } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let left = width, right = 0;
    for (let n = 0; n < data.length; n += 4) {
      if (data[n] <= 90 || data[n + 3] <= 100) continue;
      const x = (n / 4) % width;
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    assert.ok(right - left > width * 0.6, `ink spans ${left} to ${right} of ${width}`);
    assert.ok(Math.abs(left + right + 1 - width) < width * 0.08);
  });
}
