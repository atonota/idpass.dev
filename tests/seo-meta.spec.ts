import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { PRODUCT_NAME, SITE_ROOT_URL, SITE_URL } from '../src/site.config.mjs';
import { RECORDS, ROUTES } from './helpers';

// Search, sharing and AI metadata on every published page (owner's decision, 1 Dec 2026): Open Graph
// and X cards, Dublin Core, schema.org JSON-LD, llms.txt and a sitemap with dates. These checks read the
// built files, so one engine is enough.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check of the build output.');
});

const DIST = join(new URL('..', import.meta.url).pathname, 'dist');
const html = (path: string) => readFileSync(join(DIST, `${path}.html`), 'utf8');
const decode = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const metas = (page: string, attr: 'name' | 'property', key: string) =>
  [...page.matchAll(new RegExp(`<meta ${attr}="${key.replace(/[.:]/g, '\\$&')}" content="([^"]*)"`, 'g'))].map((m) => decode(m[1]));
const meta = (page: string, attr: 'name' | 'property', key: string) => metas(page, attr, key)[0];
const graphOf = (page: string) => {
  const raw = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(page)?.[1];
  expect(raw, 'JSON-LD script').toBeTruthy();
  const data = JSON.parse(raw!);
  expect(data['@context']).toBe('https://schema.org');
  return data['@graph'] as any[];
};
const recordOf = (key: string) => RECORDS.find((r: any) => `${r.type === 'page' ? 'page' : r.type}:${r.id}` === key) as any;
const INDEXABLE = ROUTES.filter((r) => r.key !== 'page:thank_you');

test('every description fits a search result: 70 to 160 characters', () => {
  // se_missing.md 4.3: search engines show about 160 characters and favour descriptions of at least 70.
  const off: string[] = [];
  for (const r of INDEXABLE) {
    const text = meta(html(r.path), 'name', 'description') ?? '';
    if (text.length < 70 || text.length > 160) off.push(`${r.path} (${text.length})`);
  }
  expect(off).toEqual([]);
});

test('every page has a unique title and description per language, theme colour, icons and a manifest', () => {
  for (const l of LOCALES) {
    const routes = INDEXABLE.filter((r) => r.locale === l.code);
    const titles = routes.map((r) => /<title>([^<]*)<\/title>/.exec(html(r.path))?.[1]);
    const descriptions = routes.map((r) => meta(html(r.path), 'name', 'description'));
    expect(new Set(titles).size, `${l.code} titles`).toBe(routes.length);
    expect(new Set(descriptions).size, `${l.code} descriptions`).toBe(routes.length);
  }
  for (const r of ROUTES) {
    const page = html(r.path);
    expect(meta(page, 'name', 'theme-color'), r.path).toMatch(/^#[0-9a-f]{6}$/i);
    expect(page, r.path).toContain('<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">');
    expect(page, r.path).toContain('<link rel="manifest" href="/site.webmanifest">');
  }
  const manifest = JSON.parse(readFileSync(join(DIST, 'site.webmanifest'), 'utf8'));
  expect(manifest.start_url).toBe('/de');
  for (const icon of manifest.icons) expect(existsSync(join(DIST, icon.src)), icon.src).toBe(true);
});

test('Open Graph and X card tags are complete, and every share image exists in the build', () => {
  for (const r of ROUTES) {
    const page = html(r.path);
    for (const key of ['og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt', 'og:locale', 'og:site_name']) {
      expect(meta(page, 'property', key), `${r.path} ${key}`).toBeTruthy();
    }
    expect(meta(page, 'property', 'og:url')).toBe(`${SITE_URL}/${r.path}`);
    expect(meta(page, 'property', 'og:locale')).toBe(r.locale.replace('-', '_'));
    const others = ROUTES.filter((x) => x.key === r.key && x.locale !== r.locale).map((x) => x.locale.replace('-', '_')).sort();
    expect(metas(page, 'property', 'og:locale:alternate').sort(), `${r.path} alternates`).toEqual(others);
    const image = meta(page, 'property', 'og:image');
    expect(image.startsWith(SITE_ROOT_URL), image).toBe(true);
    expect(existsSync(join(DIST, new URL(image).pathname)), `${r.path}: ${image} exists`).toBe(true);
    expect([meta(page, 'property', 'og:image:width'), meta(page, 'property', 'og:image:height')]).toEqual(['1200', '630']);
    const record = recordOf(r.key);
    if (record?.image) expect(image, `${r.path} uses its photo`).toMatch(new RegExp(`/_astro/${record.image}\\.`));
    expect(meta(page, 'name', 'twitter:card')).toBe('summary_large_image');
    for (const key of ['twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) expect(meta(page, 'name', key), `${r.path} ${key}`).toBeTruthy();
  }
});

test('Dublin Core describes every page', () => {
  for (const r of ROUTES) {
    const page = html(r.path);
    expect(page).toContain('<link rel="schema.DC" href="http://purl.org/dc/elements/1.1/">');
    for (const key of ['DC.title', 'DC.description', 'DC.creator', 'DC.publisher', 'DC.subject', 'DC.date', 'DC.type', 'DC.format', 'DC.identifier', 'DC.language', 'DC.rights', 'DCTERMS.modified']) {
      expect(meta(page, 'name', key), `${r.path} ${key}`).toBeTruthy();
    }
    expect(meta(page, 'name', 'DC.language')).toBe(r.locale);
    expect(meta(page, 'name', 'DC.identifier')).toBe(`${SITE_URL}/${r.path}`);
    expect(meta(page, 'name', 'DC.date')).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(meta(page, 'name', 'DC.format')).toBe('text/html');
  }
});

test('JSON-LD parses on every page and carries the required properties of each type', () => {
  const seen = new Set<string>();
  for (const r of ROUTES) {
    const graph = graphOf(html(r.path));
    const byType = (type: string) => graph.filter((n) => [].concat(n['@type']).includes(type as never));
    const where = r.path;
    const org = byType('Organization')[0];
    expect(org?.name && org?.url && org?.logo?.url, `${where} Organization`).toBeTruthy();
    expect(existsSync(join(DIST, new URL(org.logo.url).pathname))).toBe(true);
    expect(byType('WebSite')[0]?.url, `${where} WebSite`).toBe(SITE_ROOT_URL);
    const pageNode = graph.find((n) => String(n['@id']).endsWith('#webpage'));
    expect(pageNode?.url, `${where} page node`).toBe(`${SITE_URL}/${r.path}`);
    expect(pageNode.inLanguage).toBe(r.locale);
    seen.add(pageNode['@type']);
    if (r.key !== 'page:home') {
      const crumbs = byType('BreadcrumbList')[0];
      expect(crumbs?.itemListElement?.length, `${where} breadcrumbs`).toBeGreaterThanOrEqual(2);
      expect(crumbs.itemListElement.at(-1).item).toBe(`${SITE_URL}/${r.path}`);
    }
    if (r.key === 'page:company') expect(pageNode['@type']).toBe('AboutPage');
    if (r.key === 'page:contact') expect(pageNode['@type']).toBe('ContactPage');
    if (pageNode['@type'] === 'FAQPage') {
      expect(pageNode.mainEntity.length).toBeGreaterThan(0);
      for (const q of pageNode.mainEntity) expect(q.name && q.acceptedAnswer?.text, `${where} FAQ`).toBeTruthy();
    }
    const record = recordOf(r.key);
    const expectNode = (type: string, props: string[]) => {
      const node = byType(type)[0];
      expect(node, `${where} ${type}`).toBeTruthy();
      for (const p of props) expect(node[p], `${where} ${type}.${p}`).toBeTruthy();
      seen.add(type);
      return node;
    };
    if (record.type === 'product') {
      const app = expectNode('SoftwareApplication', ['name', 'description', 'applicationCategory', 'operatingSystem', 'url']);
      if (r.key === 'product:idp-pass') {
        // The approved cloud price list (IP-U01): four offers in US dollars, named as the page shows them.
        expect(app.offers, where).toHaveLength(4);
        for (const o of app.offers) expect(o.priceCurrency, where).toBe('USD');
      } else {
        for (const o of app.offers ?? []) expect(o.priceCurrency).toBe('EUR');
      }
    }
    if (record.type === 'service') expectNode('Service', ['name', 'description', 'provider', 'url']);
    if (record.type === 'job' && !record.demo && !record.t[r.locale].demo) {
      const job = expectNode('JobPosting', ['title', 'description', 'datePosted', 'hiringOrganization', 'jobLocation']);
      expect(job.datePosted).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    // A sample job advert must not reach job search.
    if (record.type === 'job' && (record.demo || record.t[r.locale].demo)) expect(byType('JobPosting'), `${where} sample job`).toEqual([]);
    // Guides, reports and fact sheets are TechArticles; a dated resource also names its publication date.
    if (record.type === 'resource' && ['guide', 'report', 'facts'].includes(record.kind)) {
      expectNode('TechArticle', ['headline', 'image', 'dateModified', 'author', 'publisher', ...(record.date || record.t[r.locale].date ? ['datePublished'] : [])]);
    } else if (record.type === 'resource') expectNode(record.kind === 'news' ? 'NewsArticle' : 'Article', ['headline', 'image', 'dateModified', 'author', 'publisher', ...(record.date || record.t[r.locale].date ? ['datePublished'] : [])]);
    if (record.type === 'customer_story') expectNode('Article', ['headline', 'image', 'dateModified', 'author', 'publisher', ...(record.date || record.t[r.locale].date ? ['datePublished'] : [])]);
    // No invented ratings or reviews.
    expect(JSON.stringify(graph), where).not.toMatch(/AggregateRating|"Review"/);
  }
  // Service pages are sample content and are not built (26 Dec 2026); Service joins with a real one.
  const types = ['AboutPage', 'ContactPage', 'FAQPage', 'CollectionPage', 'SoftwareApplication', 'Article', 'TechArticle', 'NewsArticle'];
  if (ROUTES.some((r) => r.type === 'service')) types.push('Service');
  for (const type of types) expect(seen.has(type), type).toBe(true);
});

test('llms.txt lists every published page; llms-full.txt carries their text; the sitemap has dates', () => {
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  expect(llms.startsWith('# ')).toBe(true);
  for (const r of INDEXABLE) expect(llms, r.path).toContain(`](${SITE_URL}/${r.path}):`);
  const full = readFileSync(join(DIST, 'llms-full.txt'), 'utf8');
  for (const r of INDEXABLE) expect(full, r.path).toContain(`URL: ${SITE_URL}/${r.path}\n`);
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const urls = sitemap.split('<url>').slice(1);
  expect(urls.length).toBe(INDEXABLE.length);
  for (const u of urls) expect(u, u.slice(0, 80)).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  // Pages with a photo name it as a sitemap image, and the file exists.
  const images = [...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => m[1]);
  // Sample pages are not built (26 Dec 2026), so fewer pages name a photo.
  expect(images.length).toBeGreaterThan(60);
  for (const src of images) expect(existsSync(join(DIST, new URL(src).pathname)), src).toBe(true);
});

test('llms.txt, llms-full.txt and the sitemap list exactly the same pages, from the same route filter', async () => {
  // The package builds all three from the built pages. strictPages stops the build when a built page
  // is not a route of buildRoutes(records) (no showDemo), so a hidden sample page is never listed.
  const { default: findability } = await import('../bulunabilirlik.config.mjs');
  expect(findability.strictPages).toBe(true);
  const sitemap = readFileSync(join(DIST, 'sitemap.txt'), 'utf8').trim().split('\n').sort();
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8').split('## Optional')[0];
  const listed = [...llms.matchAll(/^- \[[^\]]*\]\((https:[^)]+)\)/gm)].map((m) => m[1]).sort();
  const full = [...readFileSync(join(DIST, 'llms-full.txt'), 'utf8').matchAll(/^URL: (\S+)$/gm)].map((m) => m[1]).sort();
  expect(listed).toEqual(sitemap);
  expect(full).toEqual(sitemap);
  expect(sitemap).toEqual(INDEXABLE.map((r) => `${SITE_URL}/${r.path}`).sort());
  // llms.txt makes no claim about sample content: sample records do not reach the public site.
  expect(findability.llms.details.join(' ')).not.toMatch(/sample content/i);
});

test('IndexNow: the key file is published, and the test only does a dry run', async () => {
  const { INDEXNOW_KEY, SEARCH_INDEXING } = await import('../src/site.config.mjs');
  expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/);
  expect(readFileSync(join(DIST, `${INDEXNOW_KEY}.txt`), 'utf8')).toBe(INDEXNOW_KEY);
  expect(existsSync(join(DIST, '..', 'public', `${INDEXNOW_KEY}.txt`)), 'the package writes the key file; public/ keeps no copy').toBe(false);
  const { default: findability } = await import('../bulunabilirlik.config.mjs');
  expect(findability.indexnow.key).toBe(INDEXNOW_KEY);
  expect(findability.indexing).toBe(SEARCH_INDEXING);
  // The package's IndexNow step runs after the Pages deploy; the findability check runs before the upload.
  const workflow = readFileSync(join(DIST, '..', '.github/workflows/deploy.yml'), 'utf8');
  expect(workflow.indexOf('npx bulunabilirlik indexnow')).toBeGreaterThan(workflow.indexOf('actions/deploy-pages@'));
  expect(workflow.indexOf('npx bulunabilirlik check --dist dist')).toBeLessThan(workflow.indexOf('actions/upload-pages-artifact@'));
  expect(workflow.indexOf('npx bulunabilirlik check --dist dist')).toBeGreaterThan(workflow.indexOf('npm run build'));
});

test('links that open a new tab protect the opener; internal links stay plain', () => {
  for (const r of ROUTES) {
    const page = html(r.path);
    for (const tag of page.match(/<a\b[^>]*>/g) ?? []) {
      if (/target="_blank"/.test(tag)) expect(tag, r.path).toMatch(/rel="[^"]*noopener[^"]*noreferrer|rel="[^"]*noreferrer[^"]*noopener/);
      if (/href="\//.test(tag)) expect(tag, `${r.path}: internal link`).not.toMatch(/\brel="[^"]*(nofollow|ugc|sponsored)/);
    }
  }
});

test('guides, news and customer stories show their date and author', () => {
  for (const r of ROUTES.filter((x) => x.type === 'resource' || x.type === 'customer_story')) {
    const page = html(r.path);
    const head = /<section class="page-head[\s\S]*?<\/section>/.exec(page)?.[0] ?? '';
    expect(head, `${r.path}: date`).toMatch(/<time datetime="\d{4}-\d{2}-\d{2}"[ >]/);
    expect(head, `${r.path}: author`).toContain('data-author');
  }
});

test('every product page opens with a short answer to "what is it?"', () => {
  for (const r of ROUTES.filter((x) => x.type === 'product')) {
    const record = recordOf(r.key);
    const title = record.t[r.locale].title.replace('{{PRODUCT_NAME}}', PRODUCT_NAME);
    const body = /<div class="body">([\s\S]*?)<\/div>/.exec(html(r.path))?.[1] ?? '';
    const first = /<h2[^>]*>([\s\S]*?)<\/h2>\s*<p>([\s\S]*?)<\/p>/.exec(body);
    expect(first?.[1], `${r.path}: first heading`).toContain(title);
    expect(first?.[2], `${r.path}: definition`).toContain(title);
  }
});


test('machine files: sitemap.txt, ai.txt, no TDM reservation and humans.txt', async () => {
  const xmlLocs = [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const txt = readFileSync(join(DIST, 'sitemap.txt'), 'utf8').trim().split('\n');
  expect(txt).toEqual(xmlLocs);
  expect([...txt].sort()).toEqual(INDEXABLE.map((r) => `${SITE_URL}/${r.path}`).sort());
  const ai = readFileSync(join(DIST, 'ai.txt'), 'utf8');
  // Owner's decision, 26 Dec 2026: AI models may read, quote and learn from the site.
  expect(ai).toMatch(/^User-Agent: \*$/m);
  expect(ai).toMatch(/^Allow: \/$/m);
  expect(ai).not.toMatch(/^Disallow:/m);
  expect(ai).toMatch(/train/i);
  expect(ai).toMatch(/quot/i);
  // The permission covers only the company's own content. Photos from other sources keep their licence.
  expect(ai).toMatch(/own content/i);
  expect(ai).toMatch(/Photos from other sources keep the licence of their source/);
  // W3C TDM Reservation Protocol: 0 means no reservation, and there is no policy link.
  const tdm = JSON.parse(readFileSync(join(DIST, '.well-known/tdmrep.json'), 'utf8'));
  // The bulunabilirlik package writes one rule for every path: no reservation.
  expect(tdm).toEqual([{ location: '/*', 'tdm-reservation': 0 }]);
  const humans = readFileSync(join(DIST, 'humans.txt'), 'utf8');
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  for (const file of [ai, humans, llms]) expect(file).not.toMatch(/may not be used to train|not licensed for (AI )?training|tdm-reservation/i);
  for (const part of ['/* TEAM */', '/* THANKS */', '/* SITE */', 'GORSEL-KAYNAKLARI.md', 'WCAG 2.2']) expect(humans).toContain(part);
  expect(existsSync(join(DIST, 'ads.txt'))).toBe(false);
  expect(existsSync(join(DIST, 'app-ads.txt'))).toBe(false);
  // The package stops the build when a published registry page is missing (expectedPages).
  const { default: findability } = await import('../bulunabilirlik.config.mjs');
  expect([...findability.expectedPages()].sort()).toEqual(INDEXABLE.map((r) => `${SITE_URL}/${r.path}`).sort());
});

test('no page reserves text and data mining or says noai, every page links humans.txt, and carries no verification or analytics code', () => {
  const pages = [...ROUTES.map((r) => html(r.path)), readFileSync(join(DIST, '404.html'), 'utf8'), readFileSync(join(DIST, 'index.html'), 'utf8')];
  for (const page of pages) {
    // Owner's decision, 26 Dec 2026: AI models may learn from every page.
    expect(page).not.toContain('tdm-reservation');
    expect(page).not.toMatch(/<meta name="(robots|googlebot)" content="[^"]*\bno(ai|imageai)\b/);
    expect(page).not.toMatch(/not licensed for training|nicht für das Training|eğitiminde kullanılamaz/);
    expect(page).toContain('<link rel="author" href="/humans.txt">');
    // Heading anchors on the cookie policy (id="google-analytics-4") name a service, they load nothing.
    expect(page.replace(/ id="[^"]*"/g, '')).not.toMatch(/google-site-verification|msvalidate\.01|yandex-verification|googletagmanager|google-analytics|gtag\(|clarity\.ms|mc\.yandex/);
  }
});
