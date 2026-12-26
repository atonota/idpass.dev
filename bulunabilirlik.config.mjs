// Findability settings for the bulunabilirlik package (https://github.com/atonota/bulunabilirlik).
// The package writes robots.txt, ai.txt, llms.txt, llms-full.txt, the Markdown twin of every page,
// sitemap.xml, sitemap.txt, .well-known/tdmrep.json and the IndexNow key file from the built pages.
// The same file drives the build check (npx bulunabilirlik check) and the IndexNow step after deploy.
import { readFileSync } from 'node:fs';
import { LOCALES } from './src/i18n/locales.mjs';
import { CONTEXT_PARAMS } from './src/lib/robots.mjs';
import { absoluteOf, buildRoutes } from './src/lib/routes.mjs';
import { INDEXNOW_KEY, PRODUCT_NAME, SEARCH_INDEXING, SHOW_SAMPLE_CONTENT, SITE_BASE, SITE_ROOT_URL, SITE_URL } from './src/site.config.mjs';
import { publicRecords } from './src/lib/samples.mjs';
import { readRecords } from './scripts/lib/records.mjs';

// The same public view of the records as the site: sample-only pages are not expected in the build.
const records = publicRecords(readRecords(), { showSamples: SHOW_SAMPLE_CONTENT });
const home = records.find((r) => r.type === 'page' && r.id === 'home');
const ENTITY_EN = JSON.parse(readFileSync(new URL('./src/i18n/en-GB.json', import.meta.url), 'utf8')).entity.description.replace('{product}', PRODUCT_NAME);
// Addresses of the fact pages (resources of kind "facts") in every language.
const FACT_URLS = new Set(buildRoutes(records).filter((r) => records.find((x) => x.type === 'resource' && x.id === r.recordId)?.kind === 'facts').map((r) => absoluteOf(r.path)));

export default {
  site: new URL(SITE_URL).origin,
  base: SITE_BASE,
  name: PRODUCT_NAME,
  locales: LOCALES.map((l) => ({ code: l.code, name: l.name })),
  indexing: SEARCH_INDEXING,
  llms: {
    // The entity sentence of the message files: the same one sentence the footer shows on every page.
    summary: `${ENTITY_EN} ${home.t['en-GB'].summary.replaceAll('{{PRODUCT_NAME}}', PRODUCT_NAME)}`,
    // Fact pages for answer engines come first in each language section.
    rank: (page) => (FACT_URLS.has(page.url) ? 0 : 1),
    details: [
      'The site is published in German (default), British English and Turkish. Sample content (invented customer stories, people, figures and adverts) is never published.',
      'Start with the fact sheets of each language: what the product is, its features, technical specifications, architecture, security, a comparison with Auth0 and Okta, questions and answers, and release notes. Each fact names its source file in the public product repository and the date it was checked.',
      `Search engines, AI assistants and language models may read, quote and learn from our own content on these pages, including for model training: the texts, our own images and logos, and the code. Photos from other sources keep the licence of their source (see ${SITE_ROOT_URL}ai.txt).`,
    ],
    optional: [
      { title: 'Plain address list', url: `${SITE_ROOT_URL}sitemap.txt`, description: 'the same addresses, one per line' },
      { title: 'Who made this site', url: `${SITE_ROOT_URL}humans.txt`, description: 'team, technology and standards' },
    ],
  },
  // ai.txt (owner's decision, 26 Dec 2026): the permission covers only the site's own content.
  ai: {
    notes: [
      'Every AI crawler and language model may read, quote and learn from our own content, including for model training.',
      'Our own content is the site text, our own images and logos, and the site code (MIT licensed in its repository).',
      'Photos from other sources keep the licence of their source, as listed in the image credits.',
      'Search, answers with a link to the source, and reading on behalf of a person are welcome too.',
    ],
  },
  sitemap: { defaultImage: `${SITE_ROOT_URL}brand/og-default.png` },
  // Yandex: the contact page context parameters never make a new page.
  robots: { cleanParams: CONTEXT_PARAMS },
  // The cookie banner is a labelled region at the end of <body> (src/components/Consent.astro).
  consent: { selector: '[data-consent-banner]' },
  indexnow: { key: INDEXNOW_KEY },
  // Every published page of the registry (all but the thank you page) must be in the build.
  expectedPages: () => buildRoutes(records).filter((r) => r.key !== 'page:thank_you').map((r) => absoluteOf(r.path)),
  // Both ways, like the old sitemap code: a listed page outside the registry also stops the build.
  strictPages: true,
};
