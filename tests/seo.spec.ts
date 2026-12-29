import { expect, test } from '@playwright/test';
import { FOOTER, HEADER, NAV_PAGE_IDS } from '../src/data/navigation.mjs';
import { DEFAULT_LOCALE, LOCALES } from '../src/i18n/locales.mjs';
import { COMPANY, SEARCH_INDEXING, SECURITY_REPORT_URL, SITE_BASE, SITE_ROOT_URL, SITE_URL } from '../src/site.config.mjs';
import { robotsContent } from '../src/lib/robots.mjs';
import { DEMO_ROUTES, INDEXABLE, RECORDS, ROUTES, msg, open, pathOf, routeOf } from './helpers';

// Search engine and navigation rules. The markup is the same in every engine; Chromium runs them.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Markup rules, one engine is enough.');
});

const abs = (path: string) => `${SITE_URL}${SITE_BASE}/${path}`;
const DRAFT_PATHS = RECORDS.flatMap((r) => LOCALES.filter((l) => r.t[l.code].status === 'draft').map((l) => ({ id: `${r.type}:${r.id}`, locale: l.code })));

test('canonical is self-referencing; hreflang is absolute, reciprocal and complete; x-default is German', async ({ page }) => {
  for (const route of INDEXABLE) {
    await open(page, route.path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', abs(route.path));
    const links = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => [e.getAttribute('hreflang'), e.getAttribute('href')]));
    const expected = LOCALES.map((l) => routeOf(route.key, l.code)).filter(Boolean).map((r) => [r!.locale, abs(r!.path)]);
    const de = routeOf(route.key, DEFAULT_LOCALE);
    if (de) expected.push(['x-default', abs(de.path)]);
    expect(links, route.path).toEqual(expected);
  }
});

test('pages that must not be indexed say so and carry no hreflang', async ({ page }) => {
  for (const path of [pathOf('page:thank_you', 'de-DE'), 'de/gibt-es-nicht']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', robotsContent({ indexable: false, searchIndexing: SEARCH_INDEXING })!);
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
  }
});

test('the root sends visitors to the German home page without guessing their language', async ({ page, request }) => {
  const html = await (await request.get('')).text();
  expect(html).toContain(`<meta name="robots" content="${robotsContent({ indexable: false, searchIndexing: SEARCH_INDEXING })}">`);
  expect(html).toMatch(new RegExp(`http-equiv="refresh" content="0; url=${SITE_BASE}/de"`));
  expect(html).toContain(`<link rel="canonical" href="${abs('de')}">`);
  await page.goto('');
  await page.waitForURL(/\/de$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de-DE');
});

test('sitemap.xml lists exactly the published, indexable pages and each answers 200', async ({ request }) => {
  const xml = await (await request.get('sitemap.xml')).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  expect(locs).toEqual(INDEXABLE.map((r) => abs(r.path)).sort());
  for (const loc of locs) expect((await request.get(loc.replace(`${SITE_URL}${SITE_BASE}/`, ''))).status(), loc).toBe(200);
  expect(xml).not.toContain(pathOf('page:thank_you', 'de-DE'));
  expect(xml).toContain('hreflang="x-default"');
});

test('drafts never appear: no address, no menu link, no alternate', async ({ page, request }) => {
  // Every record id with a draft translation must have no published route in that locale.
  for (const d of DRAFT_PATHS) expect(routeOf(d.id, d.locale), `${d.id} ${d.locale}`).toBeUndefined();
  const total = RECORDS.length * LOCALES.length;
  // Sample records (demo_whole) get no route in a build (26 Dec 2026).
  expect(ROUTES.length + DRAFT_PATHS.length + DEMO_ROUTES.length).toBe(total);
  // The draft English translation of a guide must answer 404.
  const draft = RECORDS.find((r) => r.id === 'guideline-documents')!.t['en-GB'];
  expect(draft.status).toBe('draft');
  expect((await request.get(`${pathOf('page:resources', 'en-GB')}/${draft.slug}`)).status()).toBe(404);
  await open(page, pathOf('page:resources', 'en-GB'));
  await expect(page.locator(`a[href$="/${draft.slug}"]`)).toHaveCount(0);
});

test('every header and footer reference resolves to a published page of the same locale', async ({ page, request }) => {
  const known = new Set(RECORDS.filter((r) => r.type === 'page').map((r) => r.id));
  for (const id of NAV_PAGE_IDS) expect(known.has(id), `registry page ${id}`).toBe(true);
  for (const l of LOCALES) {
    await open(page, pathOf('page:home', l.code));
    const hrefs = await page.locator('header a[href], footer a[href]').evaluateAll((els) => els.map((a) => a.getAttribute('href') ?? ''));
    // The configured social profiles (GitHub, LinkedIn and YouTube) are the only outside addresses.
    const social = new Set(COMPANY.social_links.map((s: any) => s.url));
    for (const href of hrefs.filter((h) => !social.has(h))) {
      const clean = href.split(/[?#]/)[0];
      expect(clean.startsWith(`${SITE_BASE}/`), href).toBe(true);
      const path = clean.slice(SITE_BASE.length + 1);
      const route = ROUTES.find((r) => r.path === path);
      expect(route, `published route for ${href}`).toBeTruthy();
      expect(route!.locale === l.code || route!.key === 'page:home', `${href} in ${l.code}`).toBe(true);
      expect((await request.get(clean.slice(SITE_BASE.length + 1))).status()).toBe(200);
    }
    // Footer columns follow the owner's structure, with unpublished pages dropped.
    const columns = await page.locator('footer .cols section').count();
    expect(columns).toBeLessThanOrEqual(FOOTER.columns.length);
    expect(HEADER.items.length).toBe(5);
  }
});

test('the offerings menu and explore footer open the local product pricing section', async ({ page }) => {
  for (const { code } of LOCALES) {
    const product = pathOf('product:idp-pass', code);
    const label = msg(code, 'nav.pricing');
    await open(page, product);
    const id = await page.getByRole('heading', { name: label, level: 2, exact: true }).getAttribute('id');
    expect(id).toBeTruthy();
    await open(page, pathOf('page:home', code));
    for (const group of ['#sub-offerings_menu', 'footer [aria-labelledby="footer-explore"]']) {
      const link = page.locator(group).getByText(label, { exact: true });
      await expect(link).toHaveAttribute('href', `${SITE_BASE}/${product}#${id}`);
    }
  }
});

test('every internal link and fragment resolves', async ({ page, request }) => {
  const targets = new Map<string, Set<string>>();
  const ids = new Map<string, Set<string>>();
  for (const route of ROUTES) {
    await open(page, route.path);
    const found = await page.evaluate(() => ({
      links: Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]')).map((a) => a.href),
      ids: Array.from(document.querySelectorAll('[id]')).map((el) => el.id),
    }));
    ids.set(new URL(page.url()).pathname, new Set(found.ids));
    for (const href of found.links) {
      const url = new URL(href);
      if (url.origin !== new URL(page.url()).origin || url.protocol === 'mailto:') continue;
      if (!targets.has(url.pathname)) targets.set(url.pathname, new Set());
      if (url.hash) targets.get(url.pathname)!.add(decodeURIComponent(url.hash.slice(1)));
    }
  }
  for (const [pathname, fragments] of targets) {
    expect(pathname.startsWith(`${SITE_BASE}/`), pathname).toBe(true);
    expect((await request.get(pathname.slice(SITE_BASE.length + 1))).status(), pathname).toBe(200);
    for (const fragment of fragments) {
      if (!ids.has(pathname)) {
        await open(page, pathname.slice(SITE_BASE.length + 1));
        ids.set(pathname, new Set(await page.evaluate(() => Array.from(document.querySelectorAll('[id]')).map((el) => el.id))));
      }
      expect(ids.get(pathname)!.has(fragment), `${pathname}#${fragment}`).toBe(true);
    }
  }
});

test('every detail page links back to its listing page', async ({ page }) => {
  for (const route of ROUTES.filter((r) => r.type !== 'page')) {
    await open(page, route.path);
    const parent = ROUTES.find((r) => r.key === route.parentKey && r.locale === route.locale)!;
    await expect(page.locator('main a[data-back]')).toHaveAttribute('href', `${SITE_BASE}/${parent.path}`);
    await expect(page.locator(`nav.breadcrumbs a[href="${SITE_BASE}/${parent.path}"]`)).toHaveCount(1);
  }
});

test('relations show on both sides', async ({ page }) => {
  const fields: Record<string, string> = { product: 'product_ids', service: 'service_ids', solution: 'solution_ids' };
  // Page path -> paths it must link to. Each page opens once: opening it per relation (416 loads
  // for 73 pages) ran past the test timeout on the slower CI runner.
  const expected = new Map<string, Set<string>>();
  const add = (from: string, to: string) => {
    if (!expected.has(from)) expected.set(from, new Set());
    expected.get(from)!.add(to);
  };
  for (const l of LOCALES) {
    for (const r of RECORDS) {
      for (const [type, field] of Object.entries(fields)) {
        for (const targetId of (r as any)[field] ?? []) {
          const from = routeOf(`${r.type}:${r.id}`, l.code);
          const to = routeOf(`${type}:${targetId}`, l.code);
          if (!from || !to || r.kind === 'news') continue;
          add(from.path, to.path);
          add(to.path, from.path);
        }
      }
    }
  }
  expect(expected.size, 'records with relations').toBeGreaterThan(0);
  for (const [path, targets] of expected) {
    await open(page, path);
    const hrefs = await page.locator('main a[href]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    for (const target of targets) expect(hrefs, `${path} -> ${target}`).toContain(`${SITE_BASE}/${target}`);
  }
});

test('robots.txt and security.txt', async ({ request }) => {
  const robots = await (await request.get('robots.txt')).text();
  expect(robots).toContain('User-agent: *');
  expect(robots).toContain(`Sitemap: ${SITE_ROOT_URL}sitemap.xml`);
  const response = await request.get('.well-known/security.txt');
  expect(response.headers()['content-type']).toContain('text/plain');
  const text = await response.text();
  expect(text).toContain(`Contact: ${SECURITY_REPORT_URL}`);
  expect(text).toContain(`Canonical: ${SITE_ROOT_URL}.well-known/security.txt`);
  for (const l of LOCALES) expect(text).toContain(`Policy: ${abs(pathOf('page:trust', l.code))}#report`);
  expect(text).toMatch(/^Preferred-Languages: de, en, tr$/m);
  const expires = Date.parse(text.match(/^Expires: (.+)$/m)?.[1] ?? '');
  expect(expires).toBeGreaterThan(Date.now());
  expect(expires - Date.now()).toBeLessThanOrEqual(366 * 24 * 3600 * 1000);
});

test('the 404 page speaks the language of the address prefix', async ({ page }) => {
  for (const l of LOCALES) {
    const response = await page.goto(`${l.prefix}/gibt-es-nicht`);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', l.code);
    await expect(page.locator('h1')).toHaveText(msg(l.code, 'notFound.title'));
    await expect(page).toHaveTitle(new RegExp(`^${msg(l.code, 'notFound.title')}`));
    await expect(page.locator('a.skip-link')).toHaveText(msg(l.code, 'skip'));
    await expect(page.locator('header a.wordmark')).toHaveAttribute('href', `${SITE_BASE}/${pathOf('page:home', l.code)}`);
    // A minimal header: the logo and the three locale home pages, no menu of one language.
    await expect(page.locator('header nav#site-menu')).toHaveCount(0);
    for (const other of LOCALES) await expect(page.locator(`header a[hreflang="${other.code}"]`)).toHaveAttribute('href', `${SITE_BASE}/${pathOf('page:home', other.code)}`);
  }
});

test('missing pages answer 404 in all three languages with a way home', async ({ page }) => {
  const response = await page.goto('tr/yok-boyle-bir-sayfa');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveCount(1);
  for (const l of LOCALES) {
    await expect(page.locator(`main [lang="${l.code}"] a`)).toHaveAttribute('href', `${SITE_BASE}/${pathOf('page:home', l.code)}`);
    await expect(page.locator(`main [lang="${l.code}"] a`)).toHaveText(msg(l.code, 'notFound.home'));
  }
  // The Turkish block comes first for a Turkish address.
  await expect(page.locator('main .not-found > section').first()).toHaveAttribute('lang', 'tr-TR');
});
