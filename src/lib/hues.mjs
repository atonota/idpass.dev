// Gives every decorative colour place of a page its hue, by rule (RENK-IDPASS.md section 2).
// Components never pick a colour. They write one of two marks, and the page middleware replaces them:
//   data-hue="auto"         one item of a sequence (step numbers, initials, chips, shapes)
//   data-hue="mirror:i:n"   item i of n in a symmetric layout (icon grids, stat bands); a group starts
//                           where i is 0
// Rules, in this order:
//   1. Balance: every new place takes a hue the page has used least so far, so on one page no hue runs
//      ahead of another by more than a step or two.
//   2. Neighbours: a hue never stands next to a hue it is hard to tell apart from, also for colour-blind
//      readers (palette.json "apart", computed by scripts/palette.mjs).
//   3. Order: among equal choices the page walks along SEQUENCE, from a start taken from the page
//      address, so pages differ and the site stays balanced.
// A mirror group is mirror-symmetric around the centre of the row. In an odd row item i and item
// n-1-i take the same hue and the middle item a hue of its own. In an even row item n-1-i takes the hue
// half a wheel from item i (PAIRS): the row then still alternates between the warm and the cool half
// of the wheel, which the side-by-side rule needs.
import palette from '../data/palette.json' with { type: 'json' };

export const SEQUENCE = palette.sequence;
export const NAMES = palette.hues.map((h) => h.name);
const OPPOSITE = Object.fromEntries(palette.pairs.flatMap(([a, b]) => [[a, b], [b, a]]));

/** A small stable hash (FNV-1a) of the page address, for the start offset. */
export function offsetOf(path) {
  let h = 0x811c9dc5;
  for (const ch of path) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h % SEQUENCE.length;
}

const MARK = /data-hue="(auto|mirror:(\d+):(\d+))"/g;
const APART = palette.apart;
const fits = (hue, near) => near.every((n) => !n || APART[hue].includes(n));
/** Compares two score lists item by item: true when a comes first. */
const before = (a, b) => {
  const k = a.findIndex((x, i) => x !== b[i]);
  return k >= 0 && a[k] < b[k];
};

/** Replaces the hue marks of one page. Returns the new HTML. */
export function assignHues(html, path) {
  if (!html.includes('data-hue="')) return html;
  const count = Object.fromEntries(NAMES.map((n) => [n, 0]));
  let cursor = offsetOf(path);
  // Candidates in walking order from the cursor.
  const walk = () => SEQUENCE.map((_, k) => SEQUENCE[(cursor + k) % SEQUENCE.length]);
  const take = (hue) => {
    count[hue] += 1;
    cursor = (SEQUENCE.indexOf(hue) + 1) % SEQUENCE.length;
    return hue;
  };
  // The least used hue that may stand next to all of near (rule 2 gives way only if nothing fits).
  const single = (near) => {
    const order = walk();
    const ok = order.filter((h) => fits(h, near));
    const pool = ok.length ? ok : order;
    const least = Math.min(...pool.map((h) => count[h]));
    return take(pool.find((h) => count[h] === least));
  };
  // The best mirror row of n items: every row the rule allows is tried (rows are short), and the row
  // whose neighbours all fit and that leaves the page's counts most even wins; the walk order breaks ties.
  const row = (size) => {
    const half = Math.floor(size / 2);
    const free = half + (size % 2);
    const order = walk();
    let best = null;
    const build = (picks) => {
      const r = new Array(size);
      for (let k = 0; k < half; k++) {
        r[k] = picks[k];
        r[size - 1 - k] = size % 2 ? picks[k] : OPPOSITE[picks[k]];
      }
      if (size % 2) r[half] = picks[half];
      return r;
    };
    const visit = (picks) => {
      if (picks.length < free) {
        for (const h of order) visit([...picks, h]);
        return;
      }
      const r = build(picks);
      const ok = r.every((h, k) => k === 0 || fits(h, [r[k - 1]]));
      const after = { ...count };
      for (const h of r) after[h] += 1;
      const spread = Object.values(after).reduce((sum, x) => sum + x * x, 0);
      const rank = order.indexOf(r[0]);
      const key = [ok ? 0 : 1, spread, rank];
      if (!best || before(key, best.key)) best = { r, key };
    };
    visit([]);
    for (const h of best.r) take(h);
    return best.r;
  };
  let previous = null;
  let group = [];
  return html.replace(MARK, (_, kind, i, n) => {
    if (kind === 'auto') {
      previous = single([previous]);
      return `data-hue="${previous}"`;
    }
    const index = Number(i);
    const size = Number(n);
    if (index === 0 || group.length !== size) {
      group = row(size);
    }
    previous = group[Math.min(index, size - 1)];
    return `data-hue="${previous}"`;
  });
}

/** Hue counts of one page, by name. */
export function countHues(html) {
  const counts = Object.fromEntries(NAMES.map((n) => [n, 0]));
  for (const m of html.matchAll(/data-hue="([a-z]+)"/g)) if (m[1] in counts) counts[m[1]] += 1;
  return counts;
}
