import { readFileSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';
import { readRecords } from '../scripts/lib/records.mjs';
import { LOCALES } from '../src/i18n/locales.mjs';
import { buildRoutes } from '../src/lib/routes.mjs';

/** Records and routes read straight from disk: an independent view of what must be published. */
export const RECORDS = readRecords();
export const ROUTES: Array<{ key: string; recordId: string; type: string; locale: string; prefix: string; path: string; parentKey: string | null }> =
  buildRoutes(RECORDS);
export const ALL_PATHS = ROUTES.map((r) => r.path);
/**
 * Routes that only the dev server builds: records marked demo_whole (sample content, owner's decision
 * of 26 Dec 2026, src/lib/demo.mjs). Tests of a template that today has only sample records skip
 * with this reason until a real record is published.
 */
export const DEMO_ROUTES = buildRoutes(RECORDS, { showDemo: true }).filter((d: any) => !ROUTES.some((r) => r.key === d.key && r.locale === d.locale));
export const SAMPLE_ONLY = 'Only sample content uses this page today; sample content is not built (26 Dec 2026).';
export const INDEXABLE = ROUTES.filter((r) => r.key !== 'page:thank_you');
export const routeOf = (key: string, locale: string) => ROUTES.find((r) => r.key === key && r.locale === locale);
export const pathOf = (key: string, locale: string) => {
  const r = routeOf(key, locale);
  if (!r) throw new Error(`No route for ${key} in ${locale}`);
  return r.path;
};
export const MESSAGES: Record<string, any> = Object.fromEntries(
  LOCALES.map((l) => [l.code, JSON.parse(readFileSync(new URL(`../src/i18n/${l.code}.json`, import.meta.url), 'utf8'))]),
);
export const msg = (locale: string, key: string) => key.split('.').reduce((o: any, k) => o?.[k], MESSAGES[locale]) as string;

/** A few pages per locale that cover every template, for checks that are too slow for all pages. */
export const SAMPLE_KEYS = [
  'page:home',
  'page:products',
  'product:idp-pass',
  'page:solutions',
  'solution:company-enforced-sign-in',
  'resource:connect-oidc',
  'resource:development-status',
  'page:trust',
  'page:contact',
  'page:company',
  'page:site_map',
];
export const SAMPLE_PATHS = LOCALES.flatMap((l) => SAMPLE_KEYS.map((k) => routeOf(k, l.code)?.path).filter(Boolean) as string[]);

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

/** The key that walks every focusable element: Safari and WebKit reach links only with Option+Tab. */
export const tabKey = (browserName: string, shift = false) => `${shift ? 'Shift+' : ''}${browserName === 'webkit' ? 'Alt+' : ''}Tab`;

/** Waits for fonts so measurements use the final text metrics. */
export async function ready(page: Page) {
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

export async function open(page: Page, path: string) {
  const response = await page.goto(path);
  // A revisit may be answered from the browser cache after revalidation.
  expect([200, 304], `HTTP status for "${path}"`).toContain(response?.status());
  await ready(page);
}

/** Horizontal overflow of the whole page, in CSS px (0 means none). */
export async function pageOverflow(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return Math.max(doc.scrollWidth, document.body.scrollWidth) - doc.clientWidth;
  });
}

/** Sideways overflow inside the header. The open menu is a scroll box, so the page itself never shows it. */
export async function headerOverflow(page: Page) {
  return page.locator('.site-header').evaluate((el) => el.scrollWidth - el.clientWidth);
}

/** The deepest elements that reach past the right edge of the viewport (for failure messages). */
export async function widestElements(page: Page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const out: string[] = [];
    for (const el of Array.from(document.querySelectorAll<HTMLElement>('body *'))) {
      if (el.closest('svg, .sr-only, [data-scroll-box], .table-wrap, pre')) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.right <= width + 1) continue;
      const child = Array.from(el.children).some((c) => c.getBoundingClientRect().right > width + 1);
      if (!child) out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} right ${Math.round(r.right)} "${(el.textContent || '').trim().slice(0, 24)}"`);
    }
    return out.slice(0, 6).join(' | ');
  });
}

/** Elements whose content sticks out of their own box (scroll boxes and hidden text excepted). */
export async function overflowingBoxes(page: Page) {
  return page.evaluate(() => {
    const out: string[] = [];
    for (const el of Array.from(document.querySelectorAll<HTMLElement>('main *, header *, footer *'))) {
      const style = getComputedStyle(el);
      if (style.display === 'inline' || style.display === 'none' || style.display === 'contents') continue;
      if (['auto', 'scroll'].includes(style.overflowX)) continue;
      // picture.photo is a photo mask: the picture is scaled a little inside it on purpose (parallax).
      if (el.closest('svg, .sr-only, [data-scroll-box], .table-wrap, pre, object, noscript, picture.photo')) continue;
      if (el.getClientRects().length === 0) continue;
      if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) {
        out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${el.scrollWidth}>${el.clientWidth} "${(el.textContent || '').trim().slice(0, 30)}"`);
      }
    }
    return out;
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

/**
 * Waits until every timed movement has ended. Blocks below the first view move when the page opens and
 * when the text grows (motion.css). WebKit can read one moving block at two different moments, so its
 * links seem to overlap. Movements tied to scrolling and endless ones do not count.
 */
export async function still(page: Page) {
  await page.evaluate(async () => {
    const moving = () => document.getAnimations().filter((a) => a.timeline === document.timeline && a.playState === 'running' && Number.isFinite(a.effect?.getComputedTiming().endTime));
    for (let list = moving(); list.length; list = moving()) await Promise.all(list.map((a) => a.finished.catch(() => undefined)));
  });
}

/** Standalone controls: inline text links inside running text are exempt. */
export async function standaloneControls(page: Page) {
  await still(page);
  return page.evaluate(() => {
    const INLINE = 'p, td, th, dd, figcaption, blockquote, .body li, .inline-text';
    return Array.from(document.querySelectorAll<HTMLElement>('a[href], button, summary, [role="button"], .choice'))
      .filter((el) => {
        if (el.matches('.btn, .hit-link, .card-link')) return true;
        const block = el.closest(INLINE);
        // A link inside running text is exempt; a link that is the whole paragraph stands alone.
        return !block || (block.textContent ?? '').trim() === (el.textContent ?? '').trim();
      })
      .filter((el) => !el.matches('.skip-link, .consent-skip'))
      .filter((el) => {
        const style = getComputedStyle(el);
        return el.getClientRects().length > 0 && style.visibility !== 'hidden' && style.display !== 'none' && !el.closest('[hidden]');
      })
      .map((el) => {
        const r = el.getBoundingClientRect();
        const label = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 32);
        return { name: `${el.tagName.toLowerCase()} "${label}"`, x: r.x, y: r.y + scrollY, w: r.width, h: r.height };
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

/** Why the focused element's indicator is not allowed (empty string when it is fine). */
export async function focusIndicatorProblem(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return 'nothing focused';
    const name = `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)}"`;
    const style = getComputedStyle(el);
    if (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) return `${name}: outline ${style.outline}`;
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
      if (spread !== 0 || inset) return `${name}: enclosing shadow ${part}`;
    }
    const underline = (node: Element) => {
      const s = getComputedStyle(node);
      return s.textDecorationLine.includes('underline') && parseFloat(s.textDecorationThickness) >= 3;
    };
    // Radio buttons and check boxes show the mark under their label text.
    const choiceText = el.closest('.choice')?.querySelector('.choice-text');
    if (!bar && !underline(el) && !(choiceText && underline(choiceText))) return `${name}: no visible focus indicator`;
    return '';
  });
}

/**
 * Keeps a test away from the real measurement services. Every request to another host is answered
 * here: the Tag Manager loader gets a small stand-in script that counts its runs, anything else is
 * aborted. Returns the list of those requests, so a test can check what the page asked for.
 */
export async function holdMeasurement(page: Page) {
  const outside: string[] = [];
  page.on('request', (r) => {
    if (new URL(r.url()).hostname !== '127.0.0.1') outside.push(r.url());
  });
  await page.context().route(
    (url) => url.hostname !== '127.0.0.1',
    (route) => {
      const url = new URL(route.request().url());
      if (url.hostname === 'www.googletagmanager.com' && url.pathname === '/gtm.js') {
        return route.fulfill({ status: 200, contentType: 'text/javascript', body: 'window.__gtmRuns = (window.__gtmRuns || 0) + 1;' });
      }
      return route.abort();
    },
  );
  return outside;
}

/**
 * The banner keeps to 45 % of the screen while its text part has at least 8rem. Where the buttons would leave
 * less (short screens, large text) it may grow, but only until the text has those 8rem and never past the
 * screen (tests/consent-room.spec.ts covers every small screen).
 */
export async function expectBannerHeight(page: Page, height: number, where = '') {
  const now = await page.locator('[data-consent-banner]').evaluate((banner) => ({
    height: banner.getBoundingClientRect().height,
    text: banner.querySelector('.consent-body')!.clientHeight,
    least: 8 * parseFloat(getComputedStyle(document.documentElement).fontSize),
  }));
  if (now.height <= height * 0.45 + 1) return;
  expect(now.height, `${where}: banner inside the screen`).toBeLessThanOrEqual(height + 0.5);
  if (now.height < height - 1) expect(Math.abs(now.text - now.least), `${where}: no higher than the text needs`).toBeLessThanOrEqual(1);
}
