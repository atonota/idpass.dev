// Findability settings for the bulunabilirlik package (https://github.com/atonota/bulunabilirlik).
// The package writes robots.txt, ai.txt, llms.txt, llms-full.txt, the Markdown twin of every page,
// sitemap.xml, sitemap.txt, .well-known/tdmrep.json and the IndexNow key file from the built pages.
// The same file drives the build check (npx bulunabilirlik check) and the IndexNow step after deploy.
import { LOCALES } from './src/i18n/locales.mjs';
import { CONTEXT_PARAMS } from './src/lib/robots.mjs';
import { absoluteOf, buildRoutes } from './src/lib/routes.mjs';
import { INDEXNOW_KEY, PRODUCT_NAME, SEARCH_INDEXING, SITE_BASE, SITE_ROOT_URL, SITE_URL } from './src/site.config.mjs';
import { readRecords } from './scripts/lib/records.mjs';

const records = readRecords();
const home = records.find((r) => r.type === 'page' && r.id === 'home');

export default {
  site: new URL(SITE_URL).origin,
  base: SITE_BASE,
  name: PRODUCT_NAME,
  locales: LOCALES.map((l) => ({ code: l.code, name: l.name })),
  indexing: SEARCH_INDEXING,
  llms: {
    summary: home.t['en-GB'].summary.replaceAll('{{PRODUCT_NAME}}', PRODUCT_NAME),
    details: ['The site is published in German (default), British English and Turkish. Customer stories, people, prices and news are sample content.'],
    optional: [
      { title: 'Plain address list', url: `${SITE_ROOT_URL}sitemap.txt`, description: 'the same addresses, one per line' },
      { title: 'Who made this site', url: `${SITE_ROOT_URL}humans.txt`, description: 'team, technology and standards' },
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
