// Assigns the eight palette hues to decorative items by rule, never by hand (RENK-IDPASS.md):
// - "seq": items in a row follow SEQUENCE from a start that depends on the component, so neighbours
//   always differ (also for colour-blind readers) and all eight appear before any repeats;
// - "grid3": in a three-column grid each row is mirror-symmetric: the outer columns take the two hues
//   of one complementary pair, the middle column a hue of another pair.
// The start offset comes from a stable hash of the component's key, so the whole site uses every hue
// about equally often (the balance test measures it).
import { PAIRS, SEQUENCE } from '../../scripts/palette.mjs';

export type HueMode = 'seq' | 'grid3';

export function hueOffset(key: string) {
  let h = 2166136261;
  for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h % 8;
}

export function hueFor(key: string, i: number, mode: HueMode = 'seq'): string {
  const o = hueOffset(key);
  if (mode === 'grid3') {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const outer = PAIRS[(o + row) % 4];
    if (col === 0) return outer[0];
    if (col === 2) return outer[1];
    return PAIRS[(o + row + 2) % 4][(o + row) % 2];
  }
  return SEQUENCE[(o + i) % 8];
}

/** All eight hues once, in sequence order (for the row of brand dots). */
export const ALL_HUES = SEQUENCE;
