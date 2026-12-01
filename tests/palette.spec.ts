import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import * as P from '../scripts/palette.mjs';
import { NAMES, countHues } from '../src/lib/hues.mjs';

// RENK-IDPASS.md sections 1 to 4: the eight-colour palette is computed, built around the logo colours,
// readable, safe for colour-blind readers, and spread over the site in balance. Static checks of the
// script, the generated files and the build output, so one engine is enough.
test.beforeEach(({}, info) => test.skip(info.project.name !== 'chromium', 'Static check.'));

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const NAVY = '#141829';
const SIDE_BY_SIDE = P.SIDE_BY_SIDE;
// Site-wide share of each hue: 12.5 % ± 3 percentage points.
const SHARE_TOLERANCE = 3;

const gap = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};

test('the generated CSS and JSON match the script', () => {
  expect(readFileSync(join(ROOT, 'src/styles/palette.css'), 'utf8')).toBe(P.css());
  expect(readFileSync(join(ROOT, 'src/data/palette.json'), 'utf8')).toBe(P.json());
});

test('all eight fills share one lightness and one chroma', () => {
  expect(P.PALETTE.map((p) => p.name)).toEqual(['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'magenta']);
  for (const p of P.PALETTE) {
    const o = P.hexToOklch(p.fill);
    // 8-bit rounding of the hex value moves L and C by a few thousandths at most.
    expect(Math.abs(o.l - P.L), `${p.name} lightness`).toBeLessThan(0.006);
    expect(Math.abs(o.c - P.C), `${p.name} chroma`).toBeLessThan(0.006);
    expect(gap(o.h, p.h), `${p.name} hue`).toBeLessThan(2);
  }
  expect(P.C).toBeLessThanOrEqual(P.C_MAX);
});

test('the logo colours are the anchors and stay untouched', () => {
  const logo = readFileSync(join(ROOT, 'public/brand/idp-pass-logo.svg'), 'utf8');
  const config = logo.match(/palette:\s*\[([^\]]+)\]/)![1].match(/#[0-9a-f]{6}/gi)!;
  expect(config).toEqual(Object.values(P.LOGO_COLOURS));
  for (const p of P.PALETTE.filter((x) => x.anchor)) {
    expect(gap(p.h, P.hexToOklch(P.LOGO_COLOURS[p.name as keyof typeof P.LOGO_COLOURS]).h), `${p.name} takes the logo hue`).toBeLessThan(0.1);
    expect(p.logoDelta!, `${p.name} fill stays close to the logo colour`).toBeLessThan(0.08);
  }
  // Orange and purple sit halfway between their neighbours.
  const h = Object.fromEntries(P.PALETTE.map((p) => [p.name, p.h]));
  expect(Math.abs(h.orange - (h.red + h.yellow) / 2)).toBeLessThan(0.1);
  expect(Math.abs(h.purple - (h.blue + h.magenta) / 2)).toBeLessThan(0.1);
  // Neighbouring hues on the wheel keep a visible distance.
  const sorted = P.PALETTE.map((p) => p.h).sort((a, b) => a - b);
  const gaps = sorted.map((x, i) => gap(x, sorted[(i + 1) % sorted.length]));
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual(20);
});

test('every role meets AA contrast where it is used', () => {
  for (const p of P.PALETTE) {
    expect(P.contrast(p.ink, p.fill), `${p.name} ink on fill`).toBeGreaterThanOrEqual(4.5);
    expect(P.contrast(p.ink, p.tint), `${p.name} ink on tint`).toBeGreaterThanOrEqual(4.5);
    expect(P.contrast(p.dark, NAVY), `${p.name} dark on navy`).toBeGreaterThanOrEqual(4.5);
    expect(P.contrast(p.dark, p.shade), `${p.name} dark on shade`).toBeGreaterThanOrEqual(4.5);
    expect(P.contrast(NAVY, p.tint), `${p.name} body text on tint`).toBeGreaterThanOrEqual(4.5);
  }
});

test('hues placed side by side stay apart for colour-blind readers', () => {
  const fill = Object.fromEntries(P.PALETTE.map((p) => [p.name, p.fill]));
  expect(new Set(P.SEQUENCE)).toEqual(new Set(NAMES));
  for (const [a, b] of P.NEIGHBOURS) expect(P.seenDifference(fill[a], fill[b]), `${a} next to ${b}`).toBeGreaterThanOrEqual(SIDE_BY_SIDE);
  for (const [a, b] of P.PAIRS) expect(P.seenDifference(fill[a], fill[b]), `pair ${a} and ${b}`).toBeGreaterThanOrEqual(SIDE_BY_SIDE);
  for (const [a, list] of Object.entries(P.APART)) for (const b of list) expect(P.seenDifference(fill[a], fill[b]), `${a} may stand next to ${b}`).toBeGreaterThanOrEqual(SIDE_BY_SIDE);
});

/** Built pages, without the byte-identical folder index copies (astro.config.mjs). */
function pages() {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (name.endsWith('.html') && !(name === 'index.html' && existsSync(`${dir}.html`))) out.push(path);
    }
  };
  walk(DIST);
  return out;
}

test('the build spreads the eight hues in balance', () => {
  const total = Object.fromEntries(NAMES.map((n) => [n, 0]));
  const problems: string[] = [];
  for (const path of pages()) {
    const html = readFileSync(path, 'utf8');
    const page = path.slice(DIST.length);
    if (/data-hue="(auto|mirror:)/.test(html)) problems.push(`${page}: a hue mark was not replaced`);
    const counts = countHues(html);
    const values = Object.values(counts);
    const sum = values.reduce((s, x) => s + x, 0);
    for (const n of NAMES) total[n] += counts[n];
    // Balance on one page. With three or more uses per hue on average, no hue is used more than twice
    // as often as another. On shorter pages a ratio means little (one use against two), so there the
    // most used hue is at most two uses ahead of the least used one.
    if (sum >= 24) {
      if (Math.max(...values) > 2 * Math.min(...values)) problems.push(`${page}: ${JSON.stringify(counts)}`);
    } else if (sum > 0 && Math.max(...values) - Math.min(...values) > 2) problems.push(`${page}: ${JSON.stringify(counts)}`);
    // Neighbours inside one block keep their distance.
    const fill = Object.fromEntries(P.PALETTE.map((p) => [p.name, p.fill]));
    for (const block of html.matchAll(/<(ul|ol)[^>]*>((?:(?!<\/\1>)[\s\S])*?)<\/\1>/g)) {
      const row = [...block[2].matchAll(/<li[^>]*data-hue="([a-z]+)"/g)].map((m) => m[1]);
      for (let i = 1; i < row.length; i++) {
        if (P.seenDifference(fill[row[i - 1]], fill[row[i]]) < SIDE_BY_SIDE) problems.push(`${page}: ${row[i - 1]} next to ${row[i]}`);
      }
    }
  }
  const sum = Object.values(total).reduce((s, x) => s + x, 0);
  const shares = Object.fromEntries(NAMES.map((n) => [n, Math.round((1000 * total[n]) / sum) / 10]));
  console.log(`hue uses ${sum}; shares in %: ${JSON.stringify(shares)}`);
  test.info().annotations.push({ type: 'hue shares', description: JSON.stringify({ uses: sum, shares }) });
  expect(sum, 'the build uses the palette').toBeGreaterThan(200);
  for (const n of NAMES) expect(Math.abs(shares[n] - 12.5), `${n} share ${shares[n]} %`).toBeLessThanOrEqual(SHARE_TOLERANCE);
  expect(problems).toEqual([]);
});

test('no decorative colour is picked by hand in the stylesheets', () => {
  // The logo pastels stay for the logo motifs (pastel dots, the hero); decorative places read --hue-*.
  const css = ['src/styles/components.css', 'src/styles/global.css'].map((f) => readFileSync(join(ROOT, f), 'utf8')).join('\n');
  for (const sel of ['.icon-badge.', '.shape.', '.stats li:nth-child', '.team li:nth-child']) expect(css, sel).not.toContain(sel);
});
