// Computes the idp pass eight-colour pastel palette (owner's decision, 1 Dec 2026, RENK-IDPASS.md) and
// writes src/styles/palette.css and src/data/palette.json. Nothing here is picked by eye:
//   1. Anchors. The six pastels of the official logo (logo-repo/idp-pass-logo.svg, LOGO_CONFIG.palette)
//      are fixed points (section 4). They give the hue angles of red, yellow, green, cyan, blue and
//      magenta. Orange and purple, which the logo lacks, sit halfway between their neighbours.
//   2. One lightness L and one chroma C for all eight fills, so no colour is louder than another. They
//      are the pair, on a fixed grid, that comes closest to the six logo colours (smallest sum of ΔE OK),
//      with chroma capped for a matte look and every role inside the sRGB gamut.
//   3. Four roles per hue with one formula for all: fill, tint, ink (AA on the fill) and dark (on navy).
//   4. The order for items in a row: all eight before a repeat, and the order whose closest pair of
//      neighbours is still the most different, under normal vision and three colour-vision deficiencies.
//   5. A side-by-side table: which hues may stand next to each other (src/lib/hues.mjs uses it), and
//      the pairs half a wheel apart for mirror-symmetric rows of even length.
// Usage: node scripts/palette.mjs   (writes the files)
//        import { PALETTE, ... } from './palette.mjs'   (tests and the build)
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// ---------- Colour maths (OKLab and sRGB, Björn Ottosson's matrices) ----------

export function oklchToOklab(l, c, h) {
  const r = (h * Math.PI) / 180;
  return [l, c * Math.cos(r), c * Math.sin(r)];
}

export function oklabToLinear([l, a, b]) {
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const [L3, M3, S3] = [l_ ** 3, m_ ** 3, s_ ** 3];
  return [
    4.0767416621 * L3 - 3.3077115913 * M3 + 0.2309699292 * S3,
    -1.2684380046 * L3 + 2.6097574011 * M3 - 0.3413193965 * S3,
    -0.0041960863 * L3 - 0.7034186147 * M3 + 1.707614701 * S3,
  ];
}

export function linearToOklab([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const toSrgb = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
const toLinear = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const clamp = (x) => Math.min(1, Math.max(0, x));

export function inGamut(l, c, h) {
  return oklabToLinear(oklchToOklab(l, c, h)).every((x) => x >= -1e-4 && x <= 1 + 1e-4);
}

export function oklchToHex(l, c, h) {
  const lin = oklabToLinear(oklchToOklab(l, c, h));
  return `#${lin.map((x) => Math.round(clamp(toSrgb(x)) * 255).toString(16).padStart(2, '0')).join('')}`;
}

export function hexToLinear(hex) {
  const n = hex.replace('#', '');
  return [0, 2, 4].map((i) => toLinear(parseInt(n.slice(i, i + 2), 16) / 255));
}

export function hexToOklch(hex) {
  const [l, a, b] = linearToOklab(hexToLinear(hex));
  return { l, c: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
}

export function contrast(hexA, hexB) {
  const lum = (hex) => {
    const [r, g, b] = hexToLinear(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [x, y] = [lum(hexA), lum(hexB)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** Euclidean distance in OKLab (ΔE OK). */
export function deltaE(hexA, hexB) {
  const [a, b] = [hexA, hexB].map((h) => linearToOklab(hexToLinear(h)));
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

/** Colour-vision deficiency simulation (Machado et al. 2009, severity 1), in linear RGB. */
const CVD = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};
export const VISIONS = ['normal', ...Object.keys(CVD)];

export function simulate(hex, kind) {
  if (kind === 'normal') return hex;
  const [r, g, b] = hexToLinear(hex);
  const m = CVD[kind];
  const out = m.map((row) => clamp(row[0] * r + row[1] * g + row[2] * b));
  return `#${out.map((x) => Math.round(clamp(toSrgb(x)) * 255).toString(16).padStart(2, '0')).join('')}`;
}

/** Smallest difference between two colours over normal vision and the three deficiencies. */
export const seenDifference = (a, b) => Math.min(...VISIONS.map((v) => deltaE(simulate(a, v), simulate(b, v))));

// ---------- 1. Anchors: the logo's own colours ----------

/** The six pastels of the official logo (LOGO_CONFIG.palette), never changed here. */
export const LOGO_COLOURS = { red: '#f7a8a2', yellow: '#f7e39a', green: '#aee5a0', cyan: '#9adde3', blue: '#a9b8f5', magenta: '#e3aeeb' };

/** Wheel order (RENK-IDPASS.md section 1). */
export const NAMES = ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple', 'magenta'];

const round1 = (x) => Math.round(x * 10) / 10;
const anchorHue = (name) => round1(hexToOklch(LOGO_COLOURS[name]).h);
const between = (a, b) => round1((a + b) / 2);

/**
 * Hue angles. The six logo hues are taken as they are. Orange sits halfway between red and yellow,
 * purple halfway between blue and magenta, so both read as their name and neither crowds a neighbour.
 * The logo's own hues are not evenly spaced (the gaps run from 24 to 71 degrees); they win over even
 * spacing because the palette is built around the logo (section 4).
 */
export const HUES = (() => {
  const h = Object.fromEntries(Object.keys(LOGO_COLOURS).map((n) => [n, anchorHue(n)]));
  h.orange = between(h.red, h.yellow);
  h.purple = between(h.blue, h.magenta);
  return NAMES.map((name) => ({ name, h: h[name], anchor: name in LOGO_COLOURS }));
})();

// ---------- 2. One lightness and one chroma ----------

/** Matte cap: no fill is more saturated than this (the logo's own pastels reach 0.109). */
export const C_MAX = 0.07;
const GRID = { l: [0.8, 0.9, 0.005], c: [0.045, C_MAX, 0.0025] };
const steps = ([from, to, step]) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => Math.round((from + i * step) * 10000) / 10000);

export const { L, C, FIT } = (() => {
  let best = null;
  for (const l of steps(GRID.l)) {
    for (const c of steps(GRID.c)) {
      if (!HUES.every(({ h }) => inGamut(l, c, h) && inGamut(l - 0.05, c, h))) continue;
      const sum = HUES.filter((x) => x.anchor).reduce((s, x) => s + deltaE(oklchToHex(l, c, x.h), LOGO_COLOURS[x.name]), 0);
      if (!best || sum < best.FIT - 1e-9) best = { L: l, C: c, FIT: sum };
    }
  }
  return best;
})();

// ---------- 3. Roles: one formula for every hue ----------

/**
 * fill: the pastel itself. tint: large backgrounds and chips in the light theme (lighter, less chroma).
 * ink: text and icons on the fill and on the tint. dark: the pastel on the navy ground (stat values,
 * initials, step numbers, and chip text in the dark theme), a little darker than the fill so it does
 * not glare, same hue and chroma. shade: the tint of the dark theme, a navy-deep surface of the same
 * hue that carries the dark role as text.
 */
/** The largest chroma up to max, on a 0.0025 grid, that keeps all eight hues inside sRGB at lightness l. */
const sharedChroma = (l, max) => {
  for (let c = max; c > 0; c = Math.round((c - 0.0025) * 10000) / 10000) if (HUES.every(({ h }) => inGamut(l, c, h))) return c;
  return 0;
};

export const ROLES = {
  fill: { l: L, c: C },
  tint: { l: 0.955, c: sharedChroma(0.955, 0.02) },
  ink: { l: 0.4, c: sharedChroma(0.4, 0.075) },
  dark: { l: Math.round((L - 0.05) * 1000) / 1000, c: C },
  shade: { l: 0.32, c: sharedChroma(0.32, 0.04) },
};

/** Every hue with its four roles as hex values, and its distance to the logo colour it anchors. */
export const PALETTE = HUES.map(({ name, h, anchor }) => {
  const roles = Object.fromEntries(Object.entries(ROLES).map(([role, { l, c }]) => [role, oklchToHex(l, c, h)]));
  return { name, h, anchor, ...roles, logo: anchor ? LOGO_COLOURS[name] : null, logoDelta: anchor ? deltaE(roles.fill, LOGO_COLOURS[name]) : null };
});
export const byName = Object.fromEntries(PALETTE.map((p) => [p.name, p]));

// ---------- 4. Order for items in a row ----------

function permutations(rest) {
  if (rest.length <= 1) return [rest];
  return rest.flatMap((x, i) => permutations([...rest.slice(0, i), ...rest.slice(i + 1)]).map((p) => [x, ...p]));
}

/**
 * Cyclic order of the eight fills: red first, then the order (of all 5040) whose closest pair of
 * neighbours, the last and the first included, has the largest seen difference. Ties go to the larger
 * sum of neighbour differences, then to the first order found. Hues that look close to a reader with a
 * colour-vision deficiency are therefore never neighbours in a row.
 */
export const SEQUENCE = (() => {
  const fills = Object.fromEntries(PALETTE.map((p) => [p.name, p.fill]));
  const diff = {};
  for (const a of NAMES) for (const b of NAMES) diff[`${a}|${b}`] = a === b ? 0 : seenDifference(fills[a], fills[b]);
  let best = null;
  for (const tail of permutations(NAMES.slice(1))) {
    const order = ['red', ...tail];
    const gaps = order.map((n, i) => diff[`${n}|${order[(i + 1) % order.length]}`]);
    const min = Math.min(...gaps);
    const sum = gaps.reduce((s, x) => s + x, 0);
    if (!best || min > best.min + 1e-9 || (Math.abs(min - best.min) <= 1e-9 && sum > best.sum + 1e-9)) best = { order, min, sum };
  }
  return best.order;
})();

/**
 * The smallest seen difference (ΔE OK, worst of normal vision and three deficiencies) that two hues
 * placed side by side keep. APART lists, for each hue, the hues that may stand next to it.
 */
export const SIDE_BY_SIDE = 0.04;
export const APART = Object.fromEntries(
  PALETTE.map((p) => [p.name, PALETTE.filter((q) => q.name !== p.name && seenDifference(p.fill, q.fill) >= SIDE_BY_SIDE).map((q) => q.name)]),
);

/**
 * Pairs half a wheel apart: red-cyan, orange-blue, yellow-purple, green-magenta. At this lightness the
 * side-by-side table splits the wheel into a warm and a cool half, so a row must alternate between
 * them. An even row that mirrors one hue would put two warm (or two cool) hues next to each other in
 * its middle; mirroring each hue's opposite keeps the alternation and the symmetry.
 */
export const PAIRS = NAMES.slice(0, 4).map((n, i) => [n, NAMES[i + 4]]);

/** Neighbour pairs in SEQUENCE: consecutive items of a row. */
export const NEIGHBOURS = SEQUENCE.map((n, i) => [n, SEQUENCE[(i + 1) % SEQUENCE.length]]);

// ---------- Output ----------

export function css() {
  const lines = [
    '/*',
    ' * idp pass eight-colour pastel palette. GENERATED by scripts/palette.mjs: change the script, not this file.',
    ` * OKLCH: every fill has L ${L} and C ${C}; hues ${HUES.map((x) => `${x.name} ${x.h}`).join(', ')}.`,
    ' * Roles: fill (the pastel), tint (large backgrounds), ink (text and icons on fill and tint, AA 4.5:1),',
    ' * dark (the pastel on the navy ground). [data-hue] elements read their hue through --hue-*;',
    ' * in the dark theme --hue-fill becomes the dark role, so components need no theme rules of their own.',
    ' */',
    ':root {',
  ];
  for (const p of PALETTE) for (const role of Object.keys(ROLES)) lines.push(`  --c-hue-${p.name}-${role}: ${p[role]};`);
  lines.push('}', '');
  // Soft surfaces (chips, tinted blocks): tint with ink in the light theme, shade with dark in the dark theme.
  // Elements without a hue fall back to the neutral surfaces of tokens.css.
  lines.push(
    ':root {',
    '  --hue-fill: var(--c-surface-2);',
    '  --hue-tint: var(--c-surface-2);',
    '  --hue-ink: var(--c-ink);',
    '  --hue-dark: var(--c-inverse-ink);',
    '  --hue-shade: var(--c-surface-2);',
    '}',
    '',
    '[data-hue] {',
    '  --hue-soft: var(--hue-tint);',
    '  --hue-on-soft: var(--hue-ink);',
    '}',
    '',
    '@media (prefers-color-scheme: dark) {',
    "  :root:not([data-theme='light']) [data-hue] {",
    '    --hue-soft: var(--hue-shade);',
    '    --hue-on-soft: var(--hue-dark);',
    '  }',
    '}',
    '',
    ":root[data-theme='dark'] [data-hue] {",
    '  --hue-soft: var(--hue-shade);',
    '  --hue-on-soft: var(--hue-dark);',
    '}',
    '',
  );
  for (const p of PALETTE) {
    lines.push(`[data-hue='${p.name}'] {`);
    for (const role of Object.keys(ROLES)) lines.push(`  --hue-${role}: var(--c-hue-${p.name}-${role});`);
    lines.push('}', '');
  }
  return lines.join('\n');
}

export function json() {
  return `${JSON.stringify({ L, C, sequence: SEQUENCE, pairs: PAIRS, apart: APART, hues: PALETTE.map(({ name, h, fill, tint, ink, dark, shade }) => ({ name, h, fill, tint, ink, dark, shade })) }, null, 2)}\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  writeFileSync(new URL('../src/styles/palette.css', import.meta.url), css());
  mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../src/data/palette.json', import.meta.url), json());
  console.log(`L ${L}  C ${C}  sum of ΔE OK to the six logo colours ${FIT.toFixed(3)}`);
  for (const p of PALETTE) {
    const logo = p.anchor ? `logo ${p.logo} ΔE ${p.logoDelta.toFixed(3)}` : 'no logo colour';
    console.log(p.name.padEnd(8), String(p.h).padStart(5), p.fill, p.tint, p.ink, p.dark, p.shade, `ink/fill ${contrast(p.ink, p.fill).toFixed(2)}`, logo);
  }
  console.log('sequence', SEQUENCE.join(' '));
}
