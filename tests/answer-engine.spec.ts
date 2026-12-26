import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { buildRoutes } from '../src/lib/routes.mjs';
import { isSampleOnly } from '../src/lib/samples.mjs';
import { COMPANY, GITHUB_ORG, PRODUCT_NAME, REPOS, SITE_ROOT_URL, SITE_URL } from '../src/site.config.mjs';
import { expectedDates } from '../scripts/check-answer-engine.mjs';
import { dateProblems, jsonLdBlocks, jsonLdProblems, nodesOf, noScriptProblems, norm, samplePhrases, sampleProblems, textOf } from '../scripts/lib/answer-engine.mjs';
import { MESSAGES, RAW_RECORDS, RECORDS, ROUTES, msg, routeOf } from './helpers';

// Answer engines (AI search and assistants) and search engines quote what the HTML says. These checks
// read the build: structured data that matches the page, real page dates, no sample content, the fact
// pages and one name and one sentence for the product everywhere. One engine is enough.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check of the build output.');
});

const DIST = join(new URL('..', import.meta.url).pathname, 'dist');
const html = (path: string) => readFileSync(join(DIST, `${path}.html`), 'utf8');
const graphOf = (path: string) => jsonLdBlocks(html(path)).flatMap((b: any) => nodesOf(b.data));
const ofType = (nodes: any[], type: string) => nodes.filter((n) => [].concat(n['@type']).includes(type as never));

/** The fact pages for answer engines, in reading order (src/content/resources/facts-*). */
const FACT_IDS = ['facts-what-is', 'facts-features', 'facts-specifications', 'facts-architecture', 'facts-security', 'facts-comparison', 'facts-faq', 'facts-releases'];
const FACTS_CHECKED = '2026-12-26';

test('JSON-LD on every page is valid, complete and says only what the page shows', () => {
  expect(jsonLdProblems(DIST, { company: COMPANY.legal_company_name })).toEqual([]);
});

test('every page shows its main content, tables and FAQ answers without JavaScript', () => {
  expect(noScriptProblems(DIST)).toEqual([]);
});

test('sitemap lastmod, DCTERMS.modified and JSON-LD dateModified are the content date, never the build time', () => {
  const expected = expectedDates(RECORDS);
  expect(expected.size).toBeGreaterThan(50);
  expect(dateProblems(DIST, { siteRoot: SITE_ROOT_URL, expected })).toEqual([]);
  // A build-time date would be the same for every page: the content dates differ.
  const lastmods = new Set([...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]));
  expect(lastmods.size).toBeGreaterThan(1);
});

test('no sample page, sample item or sample section reaches a page, the sitemap or llms.txt', () => {
  const all = RAW_RECORDS.map((r: any) => r);
  const keyOf = (r: any) => (r.type === 'page' ? `page:${r.id}` : `${r.type}:${r.id}`);
  const hidden = buildRoutes(all)
    .filter((r: any) => isSampleOnly(all.find((x: any) => keyOf(x) === r.key)))
    .map((r: any) => `${SITE_URL}/${r.path}`);
  expect(hidden.length, 'the fictional stories, adverts and placeholder pages').toBeGreaterThan(20);
  for (const r of ROUTES) expect(isSampleOnly(all.find((x: any) => keyOf(x) === r.key)), r.path).toBe(false);
  const phrases = samplePhrases(RAW_RECORDS, { publicRecords: RECORDS, messages: Object.values(MESSAGES) });
  expect(phrases.length).toBeGreaterThan(50);
  expect(sampleProblems(DIST, { hidden, phrases })).toEqual([]);
});

test('the organisation is the real company, with the GitHub organisation and the product repositories', () => {
  for (const r of ROUTES.filter((x) => x.key === 'page:home' || x.key === 'product:idp-pass')) {
    const org = ofType(graphOf(r.path), 'Organization')[0];
    expect(org.name, r.path).toBe(COMPANY.legal_company_name);
    expect(org.legalName, r.path).toBe('AtonotA Arge Teknolojileri A.Ş.');
    expect(org.sameAs, r.path).toEqual(expect.arrayContaining([`https://github.com/${GITHUB_ORG}`, REPOS.product.url, REPOS.site.url]));
    expect(textOf(html(r.path)), `${r.path}: the company name is visible`).toContain(COMPANY.legal_company_name);
  }
});

test('the product page offers exactly the approved price list (IP-U01) and claims no availability', () => {
  for (const { code } of LOCALES) {
    const path = routeOf('product:idp-pass', code)!.path;
    const app = ofType(graphOf(path), 'SoftwareApplication')[0];
    expect(app.applicationCategory).toBe('SecurityApplication');
    expect(app.operatingSystem).toBe('Web');
    const prices = app.offers.map((o: any) => [o.price, o.priceCurrency]);
    expect(prices).toEqual([
      ['0', 'USD'],
      ['2', 'USD'],
      ['49', 'USD'],
      ['19', 'USD'],
    ]);
    for (const o of app.offers) expect(o, path).not.toHaveProperty('availability');
    expect(ofType(graphOf(path), 'Product'), 'no separate Product node').toEqual([]);
  }
});

test('the OIDC guide is a TechArticle and a HowTo with the steps the page shows', () => {
  for (const { code } of LOCALES) {
    const path = routeOf('resource:connect-oidc', code)!.path;
    const nodes = graphOf(path);
    expect(ofType(nodes, 'TechArticle'), path).toHaveLength(1);
    const how = ofType(nodes, 'HowTo')[0];
    expect(how.step.length, path).toBe(6);
  }
});

test('fact pages exist in every language, are dated, sourced, linked to each other and listed in llms.txt', () => {
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  for (const { code } of LOCALES) {
    const paths = FACT_IDS.map((id) => {
      const r = routeOf(`resource:${id}`, code);
      expect(r, `${id} in ${code}`).toBeTruthy();
      return r!.path;
    });
    for (const path of paths) {
      const page = html(path);
      const main = /<main\b[^>]*>([\s\S]*)<\/main>/.exec(page)![1];
      expect(ofType(graphOf(path), 'TechArticle'), path).toHaveLength(1);
      expect(main, `${path}: the date the facts were checked`).toContain(`<time datetime="${FACTS_CHECKED}">`);
      expect(main, `${path}: a source link into the product repository`).toMatch(new RegExp(`href="${REPOS.product.url.replace(/\//g, '\\/')}/(blob|tree|releases|pull)/`));
      for (const other of paths.filter((p) => p !== path)) expect(main, `${path} links to ${other}`).toContain(`href="/${other}"`);
      expect(llms, path).toContain(`](${SITE_URL}/${path}):`);
    }
    // llms.txt lists the fact pages first in each language section.
    const section = llms.split(/^## /m).find((s) => s.startsWith(`${LOCALES.find((l) => l.code === code)!.name}`))!;
    const first = [...section.matchAll(/\]\(([^)]+)\)/g)].slice(0, FACT_IDS.length).map((m) => m[1]);
    expect(first.sort()).toEqual(paths.map((p) => `${SITE_URL}/${p}`).sort());
  }
});

test('the comparison names Auth0 and Okta with sources and says where the product is weaker', () => {
  for (const { code } of LOCALES) {
    const path = routeOf('resource:facts-comparison', code)!.path;
    const page = html(path);
    expect(page).toContain('Auth0');
    expect(page).toContain('Okta');
    expect(page, 'vendor documentation as the source').toMatch(/href="https:\/\/auth0\.com\/docs\//);
    expect(page).toMatch(/href="https:\/\/(developer|help)\.okta\.com\//);
    expect(page, 'a table').toContain('<table');
  }
});

test('one product name, one company name and one sentence about the product, the same on every page', () => {
  const sentences = LOCALES.map((l) => msg(l.code, 'entity.description').replace('{product}', PRODUCT_NAME));
  for (const s of sentences) expect(s.startsWith(PRODUCT_NAME), s).toBe(true);
  for (const r of ROUTES.filter((x) => x.key !== 'page:thank_you')) {
    const text = norm(textOf(html(r.path)));
    const sentence = msg(r.locale, 'entity.description').replace('{product}', PRODUCT_NAME);
    expect(text, `${r.path}: entity sentence`).toContain(norm(sentence));
    expect(text, `${r.path}: company name`).toContain(norm(COMPANY.legal_company_name));
  }
  for (const { code } of LOCALES) {
    const path = routeOf('resource:facts-what-is', code)!.path;
    const body = /<div class="body">([\s\S]*?)<\/div>/.exec(html(path))?.[1] ?? '';
    const sentence = msg(code, 'entity.description').replace('{product}', PRODUCT_NAME);
    expect(norm(textOf(/<p>([\s\S]*?)<\/p>/.exec(body)?.[1] ?? '')), `${path}: opens with the entity sentence`).toContain(norm(sentence));
    const app = ofType(graphOf(routeOf('product:idp-pass', code)!.path), 'SoftwareApplication')[0];
    expect(app.name).toBe(PRODUCT_NAME);
  }
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  expect(llms).toContain(`> ${sentences[LOCALES.findIndex((l) => l.code === 'en-GB')]}`);
});
