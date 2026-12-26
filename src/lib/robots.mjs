// Search engine and AI crawler directives (owner's decisions, 1 Dec 2026, AI training allowed 26 Dec 2026). Pure functions: the pages,
// robots.txt, ai.txt and the tests use the same rules, and the tests can check both indexing states.

/**
 * Content of the robots meta tag for a page.
 * While indexing is off, every page says "noindex, nofollow". When it is on, pages that must never be
 * indexed (thank you, 404, the root redirect) say "noindex", and every other page allows large image
 * previews (max-image-preview:large). No snippet limits: nosnippet and max-snippet stay unused.
 */
export function robotsContent({ indexable, searchIndexing }) {
  if (!searchIndexing) return 'noindex, nofollow';
  return indexable ? 'max-image-preview:large' : 'noindex';
}

/** Query parameters the contact page reads; they never create indexable pages. */
export const CONTEXT_PARAMS = ['intent', 'product_id', 'service_id', 'solution_id', 'job_id'];

/** Search engines and assistants that fetch a page for a person: they may crawl the whole site. */
export const SEARCH_BOTS = ['Googlebot', 'Bingbot', 'YandexBot', 'DuckDuckBot', 'Applebot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];

/**
 * Crawlers that collect text for model training or datasets. Owner's decision, 26 Dec 2026: every AI
 * crawler and language model may read, quote and learn from the site. They may crawl the whole site.
 */
export const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'cohere-training-data-crawler', 'Amazonbot', 'img2dataset'];

/** robots.txt (RFC 9309): search crawlers and AI training crawlers may read everything, then the sitemaps. */
export function robotsTxt({ siteRoot }) {
  return [
    `# robots.txt for ${siteRoot}`,
    '# Search engines and assistants that open pages for a person may read the whole site.',
    '# Pages that must never be indexed (thank you, 404, the root redirect) say "noindex".',
    ...SEARCH_BOTS.map((bot) => `User-agent: ${bot}`),
    'User-agent: *',
    'Allow: /',
    '# Yandex: the contact page context parameters never make a new page.',
    `Clean-param: ${CONTEXT_PARAMS.join('&')} /`,
    '',
    '# Crawlers for AI model training and datasets are welcome too: they may read the whole site (see ai.txt).',
    ...TRAINING_BOTS.map((bot) => `User-agent: ${bot}`),
    'Allow: /',
    '',
    '# Every published page, with its language versions.',
    `Sitemap: ${siteRoot}sitemap.xml`,
    '',
  ].join('\n');
}

/** ai.txt: every AI crawler and language model may read, quote and learn from the site's own content. */
export function aiTxt({ siteRoot }) {
  return [
    `# ai.txt for ${siteRoot}`,
    '# Every AI crawler and language model may read, quote and learn from our own content, including for model training.',
    '# Our own content is the site text, our own images and logos, and the site code (MIT licensed in its repository).',
    '# Photos from other sources keep the licence of their source, as listed in the image credits.',
    '# Search, answers with a link to the source, and reading on behalf of a person are welcome too.',
    'User-Agent: *',
    'Allow: /',
    '',
  ].join('\n');
}

/** W3C TDM Reservation Protocol: 0 means no reservation, so text and data mining is allowed on every path. */
export function tdmrep() {
  return [{ location: '/', 'tdm-reservation': 0 }];
}
