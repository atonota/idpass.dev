import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { expect, test } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { COMPANY, PRODUCT_NAME, SECURITY_REPORT_URL, SECURITY_REPORTING_OPEN, SHOW_STATUS, VENDOR_DOCS } from '../src/site.config.mjs';
import { RECORDS, ROUTES, msg, open, pathOf } from './helpers';

// Content rules read the built pages. The text does not depend on the engine: Chromium runs them.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Content is engine independent.');
});

const product = RECORDS.find((r) => r.id === 'idp-pass')!;
const READY_REQS = new Set(['G-157']);
const formatDate = (locale: string, iso: string) =>
  new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

test.describe('home page', () => {
  for (const l of LOCALES) {
    test(`${l.code}: status notice by setting, seven value propositions, permission, four steps, audiences`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, pathOf('page:home', l.code));
      const notice = page.locator('main [data-not-live]');
      if (SHOW_STATUS) {
        await expect(notice).toBeVisible();
        expect(await notice.evaluate((el) => el.getBoundingClientRect().top + scrollY)).toBeLessThan(1800);
      } else {
        // Owner's decision, 24 Dec 2026: the site presents the product as finished, so no notice.
        await expect(notice).toHaveCount(0);
      }
      const cards = page.locator('[data-value-prop]');
      const props = (product as any).capabilities.filter((c: any) => c.value_prop);
      await expect(cards).toHaveCount(7);
      for (const [i, c] of props.entries()) {
        await expect(cards.nth(i).getByRole('heading')).toHaveText(c.title[l.code]);
        if (SHOW_STATUS) await expect(cards.nth(i).locator('.status')).toHaveText(msg(l.code, `status.${c.status}`));
        else await expect(cards.nth(i).locator('.status')).toHaveCount(0);
      }
      await expect(cards.locator('.status', { hasText: msg(l.code, 'status.ready') })).toHaveCount(0);
      await expect(page.locator('main h2#permission')).toBeVisible();
      await expect(page.locator('main #steps + ol > li')).toHaveCount(4);
      await expect(page.locator('[data-audience="business"] a[href$="/' + pathOf('page:products', l.code) + '"]')).toHaveCount(1);
      await expect(page.locator('[data-audience="developers"] a[href$="/' + pathOf('page:resources', l.code) + '"]')).toHaveCount(1);
    });
  }
});

test('status badges use the three labels of the page language, and "ready" only for G-157 work', async ({ page }) => {
  for (const route of ROUTES) {
    await open(page, route.path);
    const allowed = ['ready', 'progress', 'planned'].map((s) => msg(route.locale, `status.${s}`));
    const owners = await page.locator('main [data-req]').evaluateAll((els) =>
      els.map((el) => ({ req: (el as HTMLElement).dataset.req ?? '', status: el.querySelector('.status')?.textContent?.trim() ?? '' })),
    );
    for (const o of owners) {
      if (o.status) expect(allowed, `${o.status} on ${route.path}`).toContain(o.status);
      if (o.status === msg(route.locale, 'status.ready')) expect(READY_REQS.has(o.req), `${o.req} ready on ${route.path}`).toBe(true);
    }
  }
});

test('outside links point only to known hosts; e-mail links only to the support address', async ({ page }) => {
  // The comparison fact page cites the official documentation of the services it names.
  const allowed = new Set(['github.com', 'docs.github.com', 'karacaismail.github.io', 'corecore.dev', 'corecore.app', 'atonota.com', ...Object.values(VENDOR_DOCS).map((u) => new URL(u).host)]);
  // The company's own profile pages, by exact address: no other page on those hosts is allowed.
  const profiles = new Set(COMPANY.social_links.map((s: any) => s.url));
  for (const route of ROUTES) {
    await open(page, route.path);
    const hrefs = await page.locator('a[href]').evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.protocol === 'mailto:') expect(url.pathname, href).toBe(COMPANY.support_email);
      else if (url.host !== new URL(page.url()).host) expect(profiles.has(href) || allowed.has(url.host), `${href} on ${route.path}`).toBe(true);
    }
    const text = await page.locator('main').innerText();
    for (const mail of text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) ?? []) expect(mail, route.path).toBe(COMPANY.support_email);
  }
});

test('legal pages carry no draft note (owner decision, 24 Dec 2026); a flagged draft would say so at the top', async ({ page }) => {
  for (const id of ['privacy', 'terms', 'impressum', 'cookies', 'accessibility']) {
    for (const route of ROUTES.filter((x) => x.key === `page:${id}`)) {
      await open(page, route.path);
      await expect(page.locator('main [data-draft]')).toHaveCount(0);
    }
  }
  const legal = RECORDS.filter((r: any) => r.legal_draft);
  for (const r of legal) {
    for (const route of ROUTES.filter((x) => x.key === `page:${r.id}`)) {
      await open(page, route.path);
      await expect(page.locator('main [data-draft]')).toHaveText(msg(route.locale, 'legal.draft'));
      const first = await page.evaluate(() => {
        const b = document.querySelector('main [data-draft]');
        const h = document.querySelector('main h1');
        return !!b && !!h && !!(b.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      expect(first, route.path).toBe(true);
    }
  }
});

test('no page sets a cookie', async ({ page }) => {
  for (const route of ROUTES.filter((r) => r.locale === 'de-DE')) {
    await open(page, route.path);
    expect(await page.context().cookies()).toEqual([]);
  }
});

test('every page sets its language and formats dates for that language', async ({ page }) => {
  for (const route of ROUTES) {
    await open(page, route.path);
    await expect(page.locator('html')).toHaveAttribute('lang', route.locale);
    const times = await page.locator('time[datetime]').evaluateAll((els) => els.map((e) => [e.getAttribute('datetime'), e.textContent?.trim()]));
    for (const [iso, text] of times) expect(text, `${route.path} ${iso}`).toBe(formatDate(route.locale, iso!));
  }
});

/** Person and company names from the records: names are not language and stay as they are. */
const NAMES = (() => {
  const out = new Set<string>();
  const walk = (v: any) => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') {
      for (const [k, val] of Object.entries(v)) {
        if ((k === 'name' || k === 'company') && typeof val === 'string') out.add(val);
        walk(val);
      }
    }
  };
  RECORDS.forEach(walk);
  // The company's legal name and registered address are names, the same in every language.
  for (const value of [COMPANY.legal_company_name, ...COMPANY.registered_address.split(/,\s*/)]) if (value) out.add(value);
  for (const n of [...out]) for (const part of n.split(/\s+(?:GmbH|Ltd\.|AG|A\.Ş\.|Oy)$/)) if (part) out.add(part);
  return [...out].sort((a, b) => b.length - a.length);
})();

test('each page speaks only its own language in the main content', async ({ page }) => {
  // Product, technology, company and people names are the same in every language; code is skipped.
  const ENGLISH = /\b(the|and|with|your|you|this|that|for|are|of|to|is|will|can)\b/gi;
  // Words that exist only in German ("der" and "die" are left out: Turkish and English use them too).
  const GERMAN = /\b(und|das|mit|nicht|eine|wird|für|ist|oder|auch)\b/g;
  const TURKISH = /[ğĞşŞıİ]/g;
  for (const route of ROUTES) {
    await open(page, route.path);
    const text = await page.locator('main').evaluate((main) => {
      const clone = main.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('script, style, noscript, code, pre, svg, .logos, .person strong, .quote figcaption, .team, [lang]:not([lang^="' + document.documentElement.lang.slice(0, 2) + '"])').forEach((n) => n.remove());
      return clone.innerText;
    }).then((t) => NAMES.reduce((acc, n) => acc.split(n).join(' '), t));
    const hits = (re: RegExp) => [...new Set(text.match(re) ?? [])];
    if (route.locale === 'tr-TR') {
      expect(hits(ENGLISH), `English words on ${route.path}`).toEqual([]);
      expect(hits(GERMAN), `German words on ${route.path}`).toEqual([]);
    }
    if (route.locale === 'en-GB') {
      expect(hits(TURKISH), `Turkish letters on ${route.path}`).toEqual([]);
      expect(hits(GERMAN), `German words on ${route.path}`).toEqual([]);
    }
    if (route.locale === 'de-DE') {
      expect(hits(TURKISH), `Turkish letters on ${route.path}`).toEqual([]);
      expect(hits(/\b(the|and|with|your|this|that)\b/gi), `English words on ${route.path}`).toEqual([]);
    }
  }
});

test('brand names, domains and outside addresses live only in site.config.mjs', async () => {
  const root = new URL('../src/', import.meta.url).pathname;
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (['.astro', '.ts', '.mjs', '.js', '.md'].includes(extname(name)) && name !== 'site.config.mjs') files.push(full);
    }
  };
  walk(root);
  const banned = [PRODUCT_NAME, 'idpass.dev', 'github.com', 'github.io', 'atonota/'];
  const problems: string[] = [];
  for (const file of files) {
    const code = readFileSync(file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
    for (const word of banned) if (code.includes(word)) problems.push(`${file.replace(root, 'src/')}: ${word}`);
  }
  expect(problems).toEqual([]);
});

test('Turkish pages join no ideas with a middle dot, slash or arrow', async ({ page }) => {
  // Code, links, addresses and identifiers are exempt: a standard's name (ISO/IEC), a numbered act
  // (2019/1937) and repository names (owner/name).
  const ALLOWED = [/^ISO\/IEC$/, /^\d+\/\d+$/, /^[a-z0-9-]+\/[a-z0-9.-]+$/];
  const problems: string[] = [];
  for (const route of ROUTES.filter((r) => r.locale === 'tr-TR')) {
    await open(page, route.path);
    const text = await page.locator('main').evaluate((main) => {
      const clone = main.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('script, style, noscript, code, pre, a, svg').forEach((n) => n.remove());
      return clone.textContent ?? '';
    });
    for (const m of text.matchAll(/\S*[·→/]\S*/g)) {
      const token = m[0].replace(/^[^\p{L}\p{N}·→/]+|[^\p{L}\p{N}·→/]+$/gu, '');
      if (/[·→]/.test(token) || !ALLOWED.some((re) => re.test(token))) problems.push(`${route.path}: ${token}`);
    }
  }
  expect(problems).toEqual([]);
});

test('the trust centre offers private vulnerability reporting and says it is closed only while it is', async ({ page }) => {
  // Private reporting was switched on and checked (enabled=true) on 1 Dec 2026.
  expect(SECURITY_REPORTING_OPEN).toBe(true);
  for (const route of ROUTES.filter((r) => r.key === 'page:trust')) {
    await open(page, route.path);
    await expect(page.locator('main a[href="' + SECURITY_REPORT_URL + '"]'), route.path).toHaveCount(1);
    await expect(page.locator('main [data-reporting-closed]'), route.path).toHaveCount(0);
    await expect(page.locator('main'), route.path).not.toContainText(msg(route.locale, 'trust.reportingClosed'));
  }
});

