// Search engine directives from one switch (SEARCH_INDEXING in site.config.mjs). Pure functions: the
// pages, robots.txt and the tests use the same rules, and the tests can check both states.

/**
 * Content of the robots meta tag for a page, or null when the page needs none.
 * While indexing is off, every page says "noindex, nofollow". When it is on, only pages that must
 * never be indexed (thank you, 404, the root redirect) say "noindex".
 */
export function robotsContent({ indexable, searchIndexing }) {
  if (!searchIndexing) return 'noindex, nofollow';
  return indexable ? null : 'noindex';
}

/**
 * robots.txt lines. Crawling is always allowed, so crawlers can read the meta tags; the generated
 * sitemap is always listed.
 */
export function robotsTxt({ sitemapUrl }) {
  return ['User-agent: *', 'Allow: /', `Sitemap: ${sitemapUrl}`, ''].join('\n');
}
