// Computes the idp pass eight-colour pastel palette (owner's decision, 1 Dec 2026, RENK-IDPASS.md) and
// writes src/styles/palette.css. All eight hues share one OKLCH lightness and one chroma, so no colour
// is louder than another; four roles derive from each hue with one formula for all.
// Usage: node scripts/palette.mjs        (writes the CSS)
//        import { PALETTE, ... } from './palette.mjs' (tests)
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Shared lightness and chroma of the pastel fills (matte, low saturation). */
export const L = 0.86;
export const C = 0.055;

/**
 * Hue angles in OKLCH. Start: 45 degrees apart from 20 (red). Nudges, so each still reads as its name:
 * purple 290 -> 300 (at 290 and this chroma it reads blue-violet), magenta 335 -> 340 (keeps the
 * distance to purple even after that nudge). The others stay on the 45-degree grid.
 */
export const HUES = [
  { name: 'red', h: 20 },
  { name: 'orange', h: 65 },
  { name: 'yellow', h: 110 },
  { name: 'green', h: 155 },
  { name: 'cyan', h: 200 },
  { name: 'blue', h: 245 },
  { name: 'purple', h: 300 },
  { name: 'magenta', h: 340 },
];

/** One formula for every hue: the role's lightness and chroma. */
export const ROLES = {
  fill: { l: L, c: C },
  tint: { l: 0.955, c: 0.02 },
  ink: { l: 0.4, c: 0.075 },
  dark: { l: 0.8, c: C },
};

/**
 * Order for items in a row: all eight appear before any repeats. The brief suggests a step coprime with
 * 8 (step 3), but the colour-blindness check showed that step 3 puts red next to green and step 5 puts
 * yellow next to magenta, which deuteranopes cannot tell apart at this lightness. This order is the
 * cyclic order with the largest smallest difference between neighbours under normal vision,
 * protanopia, deuteranopia and tritanopia (found by trying all 5040 orders that start with red).
 */
export const SEQUENCE = ['red', 'cyan', 'orange', 'blue', 'yellow', 'magenta', 'green', 'purple'];

/** Complementary pairs (opposite on the wheel) for the mirror rule of three-column grids. */
export const PAIRS = [
  ['red', 'cyan'],
  ['orange', 'blue'],
  ['yellow', 'purple'],
  ['green', 'magenta'],
];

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

export function simulate(hex, kind) {
  const [r, g, b] = hexToLinear(hex);
  const m = CVD[kind];
  const out = m.map((row) => clamp(row[0] * r + row[1] * g + row[2] * b));
  return `#${out.map((x) => Math.round(clamp(toSrgb(x)) * 255).toString(16).padStart(2, '0')).join('')}`;
}

/** Every hue with its four roles as hex values. */
export const PALETTE = HUES.map(({ name, h }) => ({
  name,
  h,
  ...Object.fromEntries(Object.entries(ROLES).map(([role, { l, c }]) => [role, oklchToHex(l, c, h)])),
}));

/** The hue sequence for items in a row, starting at offset start. */
export const sequence = (start = 0) => Array.from({ length: 8 }, (_, i) => SEQUENCE[(start + i) % 8]);

function css() {
  const lines = [
    '/*',
    ' * idp pass eight-colour pastel palette. GENERATED by scripts/palette.mjs: edit the table there, not here.',
    ` * OKLCH: every fill has L ${L} and C ${C}; hues ${HUES.map((x) => `${x.name} ${x.h}`).join(', ')}.`,
    ' * Roles: fill (the pastel), tint (large backgrounds), ink (text and icons on the fill, AA 4.5:1),',
    ' * dark (the pastel on the navy ground). [data-hue] elements read their hue through --hue-*.',
    ' */',
    ':root {',
  ];
  for (const p of PALETTE) for (const role of Object.keys(ROLES)) lines.push(`  --c-hue-${p.name}-${role}: ${p[role]};`);
  lines.push('}', '');
  for (const p of PALETTE) {
    lines.push(`[data-hue='${p.name}'] {`);
    for (const role of Object.keys(ROLES)) lines.push(`  --hue-${role}: var(--c-hue-${p.name}-${role});`);
    lines.push('}', '');
  }
  return lines.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  writeFileSync(new URL('../src/styles/palette.css', import.meta.url), css());
  for (const p of PALETTE) console.log(p.name.padEnd(8), p.h, p.fill, p.tint, p.ink, p.dark, `ink/fill ${contrast(p.ink, p.fill).toFixed(2)}`);
}
