import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { AI_CRAWLERS, AI_TRAINING_CRAWLERS as TRAINING_BOTS, SEARCH_CRAWLERS as SEARCH_BOTS, robotsTxt } from 'bulunabilirlik/crawlers';
import { CONTEXT_PARAMS, robotsContent } from '../src/lib/robots.mjs';

// Owner's decision, 26 Dec 2026: every AI crawler may read, quote and learn from the site. These model
// training and dataset crawlers are named in the decision, so the test keeps its own copy of the list.
const AI_TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'cohere-training-data-crawler', 'Amazonbot', 'img2dataset'];
import { API_HOST, LOGIN_HOST, SEARCH_INDEXING, SITE_BASE, SITE_ROOT_URL, SITE_URL } from '../src/site.config.mjs';
import { ROUTES } from './helpers';

// Publishing at https://idpass.dev (owner's decisions, 1 Dec 2026): the site lives at the domain root,
// every page says "noindex, nofollow" while SEARCH_INDEXING is false, and robots.txt still allows
// crawling so crawlers can read that tag.
const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

function builtPages() {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html')) out.push(full);
    }
  };
  walk(DIST);
  return out;
}

test.describe('publishing at the domain root', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'chromium', 'Static check.');
  });

  test('the production defaults serve the site at the root of idpass.dev', () => {
    expect(SITE_URL).toBe('https://idpass.dev');
    expect(SITE_BASE).toBe('');
    expect(SITE_ROOT_URL).toBe('https://idpass.dev/');
    const index = readFileSync(join(DIST, 'index.html'), 'utf8');
    expect(index).toContain('http-equiv="refresh" content="0; url=/de"');
    expect(index).toContain('<link rel="canonical" href="https://idpass.dev/de">');
    const security = readFileSync(join(DIST, '.well-known/security.txt'), 'utf8');
    expect(security).toContain('Canonical: https://idpass.dev/.well-known/security.txt');
    expect(security).toMatch(/^Policy: https:\/\/idpass\.dev\/de\/trust-center#report$/m);
    const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBeGreaterThan(100);
    for (const loc of locs) expect(loc).toMatch(/^https:\/\/idpass\.dev\/(de|en-gb|tr)(\/|$)/);
  });

  test('the sign-in host is pass.idpass.dev and the API gateway is api.idpass.dev', () => {
    // Owner's decision, 3 Dec 2026: the sign-in host moved from the old prefix to pass.
    expect(LOGIN_HOST).toBe('pass.idpass.dev');
    expect(API_HOST).toBe('api.idpass.dev');
    const stale: string[] = [];
    for (const file of builtPages()) {
      if (/\blogin\.(?:(?:alpha|beta|rc)\.)?idpass\.dev/.test(readFileSync(file, 'utf8'))) stale.push(file.slice(DIST.length + 1));
    }
    expect(stale).toEqual([]);
  });

  test('the OIDC guide gives the live sign-in issuer path', () => {
    // Owner's decision, 24 Dec 2026: the live issuer is https://pass.idpass.dev/realms/platform.
    const stale: string[] = [];
    const guides: string[] = [];
    for (const file of builtPages()) {
      const html = readFileSync(file, 'utf8');
      if (/pass\.idpass\.dev\/t\//.test(html)) stale.push(file.slice(DIST.length + 1));
      if (html.includes('OIDC_ISSUER=')) guides.push(file.slice(DIST.length + 1));
    }
    expect(stale).toEqual([]);
    expect(guides.length).toBeGreaterThanOrEqual(3);
    for (const file of guides) expect(readFileSync(join(DIST, file), 'utf8')).toContain('https://pass.idpass.dev/realms/platform');
  });

  test('no built page refers to the old project path', () => {
    const bad: string[] = [];
    for (const file of builtPages()) {
      // The old project path was /idpass.dev/ on github.io; the domain itself (https://idpass.dev/) is fine.
      const html = readFileSync(file, 'utf8');
      if (/(href|src|srcset|content|action)="\/idpass\.dev\/|github\.io\/idpass\.dev/.test(html)) bad.push(file.slice(DIST.length + 1));
    }
    expect(bad).toEqual([]);
  });

  test('the deploy workflow builds for the root, uploads and deploys to Pages, and still runs the tests', () => {
    const workflow = readFileSync(join(ROOT, '.github/workflows/deploy.yml'), 'utf8');
    expect(workflow).toMatch(/SITE_URL: https:\/\/idpass\.dev/);
    expect(workflow).toMatch(/SITE_BASE: ''/);
    expect(workflow).not.toContain('check:publish');
    // Owner's decision (1 Dec 2026): publish at once; the tests run and report but do not block.
    expect(workflow.indexOf('npx playwright test')).toBeGreaterThan(0);
    expect(workflow.indexOf('actions/upload-pages-artifact@')).toBeGreaterThan(workflow.indexOf('npm run build'));
    expect(workflow).toMatch(/include-hidden-files: true/);
    expect(workflow).toContain('actions/deploy-pages@');
    expect(existsSync(join(ROOT, 'scripts/check-publish.mjs')), 'the publish lock is removed').toBe(false);
    expect(JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).scripts['check:publish']).toBeUndefined();
    expect(existsSync(join(DIST, 'CNAME')), 'no CNAME file: the domain is set in the repository settings').toBe(false);
  });
});

test.describe('search indexing switch', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'chromium', 'Static check.');
  });

  test('both states of the switch give the right robots directives', () => {
    // Switch off: every page is "noindex, nofollow".
    expect(robotsContent({ indexable: true, searchIndexing: false })).toBe('noindex, nofollow');
    expect(robotsContent({ indexable: false, searchIndexing: false })).toBe('noindex, nofollow');
    // Switch on: normal pages allow large image previews; thank you, 404 and the redirect stay noindex.
    expect(robotsContent({ indexable: true, searchIndexing: true })).toBe('max-image-preview:large');
    expect(robotsContent({ indexable: false, searchIndexing: true })).toBe('noindex');
    // robots.txt allows search crawlers in either state and names the sitemap.
    const txt = robotsTxt({ siteRoot: 'https://idpass.dev/', cleanParams: CONTEXT_PARAMS });
    expect(txt).toContain('User-agent: *\nAllow: /');
    expect(txt).toContain('Sitemap: https://idpass.dev/sitemap.xml');
  });

  test('the owner allowed indexing: pages may be indexed, the thank you, 404 and redirect pages may not', () => {
    // Owner's decision, 24 Dec 2026: the site is open to search engines.
    expect(SEARCH_INDEXING, 'the owner allowed indexing').toBe(true);
    const pages = builtPages();
    // Sample content is not built (26 Dec 2026), so the site has about a hundred pages today.
    expect(pages.length).toBeGreaterThan(100);
    for (const file of pages) {
      const html = readFileSync(file, 'utf8');
      const where = file.slice(DIST.length + 1);
      const robots = html.match(/<meta name="robots" content="[^"]*">/g) ?? [];
      const googlebot = html.match(/<meta name="googlebot" content="[^"]*">/g) ?? [];
      expect(robots.length, `${where}: one robots tag`).toBe(1);
      expect(googlebot, `${where}: googlebot matches robots`).toEqual(robots.map((t) => t.replace('name="robots"', 'name="googlebot"')));
      expect(robots[0], `${where}: robots`).toMatch(/^<meta name="robots" content="(max-image-preview:large|noindex)">$/);
      expect(html, `${where}: no notice bar`).not.toContain('data-demo-notice');
    }
    const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
    // robots.txt comes from the bulunabilirlik package (settings: bulunabilirlik.config.mjs).
    expect(robots).toBe(robotsTxt({ siteRoot: 'https://idpass.dev/', cleanParams: CONTEXT_PARAMS }));
    // Groups (RFC 9309): search crawlers, AI training and dataset crawlers and * may read everything.
    const groups = robots.split(/\n\s*\n/).map((block) => block.split('\n').filter((l) => l && !l.startsWith('#')));
    const groupOf = (bot: string) => groups.find((g) => g.includes(`User-agent: ${bot}`));
    // The package names every crawler of the decision (Amazonbot is in its AI search list).
    expect(AI_CRAWLERS).toEqual(expect.arrayContaining(AI_TRAINING_BOTS));
    for (const bot of [...SEARCH_BOTS, ...AI_TRAINING_BOTS, ...TRAINING_BOTS, '*']) expect(groupOf(bot), bot).toContain('Allow: /');
    expect(robots, 'no crawler is blocked').not.toMatch(/^Disallow:/m);
    expect(robots).toMatch(/^Clean-param: intent&product_id&service_id&solution_id&job_id \/$/m);
    for (const line of robots.split('\n')) expect(line, 'strict robots.txt syntax').toMatch(/^(#.*|User-[aA]gent: \S+|Allow: \/|Content-Signal: [a-z-]+=(yes|no)(, [a-z-]+=(yes|no))*|Content-Usage: [a-z-]+=[yn](, [a-z-]+=[yn])*|Clean-param: \S+ \/|Sitemap: https:\/\/\S+|)$/);
  });

  test('every route answers at the root address', async ({ request }) => {
    for (const r of ROUTES.filter((x) => x.locale === 'de-DE')) expect((await request.get(`/${r.path}`)).status(), r.path).toBe(200);
  });
});
