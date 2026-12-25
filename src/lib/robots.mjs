// Search engine and AI crawler directives (owner's decisions, 1 Dec 2026). Pure functions: the pages,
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

/** Crawlers that collect text for model training or datasets: the owner does not allow them. */
export const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'cohere-training-data-crawler', 'Amazonbot', 'img2dataset'];

/** robots.txt (RFC 9309): one group for search crawlers, one for training crawlers, the sitemaps. */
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
    '# Crawlers for model training and datasets may not use this site (see ai.txt and /.well-known/tdmrep.json).',
    ...TRAINING_BOTS.map((bot) => `User-agent: ${bot}`),
    'Disallow: /',
    '',
    '# Every published page, with its language versions.',
    `Sitemap: ${siteRoot}sitemap.xml`,
    '',
  ].join('\n');
}

/** ai.txt: no use of the site's text, photos or code from this site for training AI models. */
export function aiTxt({ siteRoot }) {
  return [
    `# ai.txt for ${siteRoot}`,
    '# The texts and photos of this site may not be used to train AI models or to build datasets.',
    '# Search, answers with a link to the source, and reading on behalf of a person are welcome.',
    '# The site code is MIT licensed in its repository; that licence does not cover the site text.',
    'User-Agent: *',
    'Disallow: /',
    '',
  ].join('\n');
}

/** W3C TDM Reservation Protocol: text and data mining rights are reserved for every path. */
export function tdmrep({ siteRoot }) {
  return [{ location: '/', 'tdm-reservation': 1, 'tdm-policy': `${siteRoot}ai.txt` }];
}
