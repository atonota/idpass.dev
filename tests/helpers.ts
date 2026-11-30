import { expect, type Page } from '@playwright/test';
import { PAGES } from '../src/data/pages.mjs';

export const ALL_PATHS: string[] = PAGES.map((p) => p.path);

/** Acceptance widths in the order the owner's rules require. */
export const VIEWPORTS = [
  { name: '320', width: 320, height: 568 },
  { name: '360', width: 360, height: 640 },
  { name: '375', width: 375, height: 667 },
  { name: '390', width: 390, height: 844 },
  { name: 'landscape', width: 812, height: 375 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1366, height: 900 },
] as const;

/** Waits for fonts so measurements use the final text metrics. */
export async function ready(page: Page) {
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

export async function open(page: Page, path: string) {
  const response = await page.goto(path);
  expect(response?.status(), `HTTP status for "${path}"`).toBe(200);
  await ready(page);
}

/** Horizontal overflow of the whole page, in CSS px (0 means none). */
export async function pageOverflow(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return Math.max(doc.scrollWidth, document.body.scrollWidth) - doc.clientWidth;
  });
}

/** Visible text rendered below the minimum size, including scaled SVG text. */
export async function smallText(page: Page, min = 14) {
  return page.evaluate((minimum) => {
    const out: string[] = [];
    const visible = (el: Element) => {
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') return false;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 1 || rect.height <= 1) return false;
      // Visually hidden text (screen-reader only) is clipped to one pixel and is not read on screen.
      if (el.closest('.sr-only')) return false;
      return true;
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set<Element>();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent || !node.textContent.trim()) continue;
      const el = node.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      if (el.closest('script, style, noscript, template')) continue;
      if (!visible(el)) continue;
      let size = parseFloat(getComputedStyle(el).fontSize);
      const svg = el.closest('svg');
      if (svg && svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width) {
        size *= svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      }
      if (size < minimum - 0.01) out.push(`${el.tagName.toLowerCase()} ${size.toFixed(1)}px "${node.textContent.trim().slice(0, 30)}"`);
    }
    return out;
  }, min);
}

/** Selector-free list of standalone controls: inline text links inside running text are exempt. */
export async function standaloneControls(page: Page) {
  return page.evaluate(() => {
    const INLINE = 'p, td, th, dd, figcaption, blockquote, .inline-text';
    return Array.from(document.querySelectorAll<HTMLElement>('a[href], button, summary, [role="button"]'))
      .filter((el) => !el.closest(INLINE))
      .filter((el) => !el.classList.contains('skip-link'))
      .filter((el) => {
        const style = getComputedStyle(el);
        return el.getClientRects().length > 0 && style.visibility !== 'hidden' && style.display !== 'none';
      })
      .map((el) => {
        const r = el.getBoundingClientRect();
        const label = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 32);
        return { name: `${el.tagName.toLowerCase()} "${label}"`, x: r.x, y: r.y, w: r.width, h: r.height };
      });
  });
}

/** Pairs of standalone controls whose boxes overlap (tolerance 1 CSS px). */
export async function overlappingControls(page: Page) {
  const rows = await standaloneControls(page);
  const hits: string[] = [];
  for (let i = 0; i < rows.length; i += 1) {
    for (let j = i + 1; j < rows.length; j += 1) {
      const a = rows[i];
      const b = rows[j];
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix > 1 && iy > 1) hits.push(`${a.name} / ${b.name}`);
    }
  }
  return hits;
}

/** Describes why the focused element's indicator is not allowed (empty string when it is fine). */
export async function focusIndicatorProblem(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return 'nothing focused';
    const style = getComputedStyle(el);
    const name = `${el.tagName.toLowerCase()} "${(el.textContent || '').trim().slice(0, 24)}"`;
    if (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) return `${name}: outline ${style.outline}`;
    // Split the shadow list at top-level commas only.
    const parts: string[] = [];
    let depth = 0;
    let current = '';
    for (const ch of style.boxShadow === 'none' ? '' : style.boxShadow) {
      if (ch === '(') depth += 1;
      if (ch === ')') depth -= 1;
      if (ch === ',' && depth === 0) {
        parts.push(current.trim());
        current = '';
      } else current += ch;
    }
    if (current.trim()) parts.push(current.trim());
    let bar = false;
    for (const part of parts) {
      const colour = part.match(/rgba?\([^)]*\)|transparent/)?.[0] ?? '';
      const alpha = colour.startsWith('rgba') ? parseFloat(colour.split(',')[3]) : colour === 'transparent' ? 0 : 1;
      if (alpha === 0) continue;
      const nums = part.replace(/rgba?\([^)]*\)/, '').match(/-?\d+(\.\d+)?px/g)?.map(parseFloat) ?? [];
      const [x = 0, y = 0, blur = 0, spread = 0] = nums;
      const inset = /\binset\b/.test(part);
      if (inset && x === 0 && y < 0 && blur === 0 && spread === 0) {
        bar = true;
        continue;
      }
      // Any other visible shadow while focused would read as a frame or a ring.
      if (spread !== 0 || inset) return `${name}: enclosing shadow ${part}`;
    }
    const underline =
      style.textDecorationLine.includes('underline') && parseFloat(style.textDecorationThickness) >= 3;
    if (!bar && !underline) return `${name}: no visible focus indicator`;
    return '';
  });
}
