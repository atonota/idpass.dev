// robots.txt: crawling is allowed, so crawlers can read each page's robots meta tag (noindex while
// SEARCH_INDEXING is off); the generated sitemap lists the published pages.
import { SITE_ROOT_URL } from '../site.config.mjs';
import { robotsTxt } from '../lib/robots.mjs';

export function GET() {
  return new Response(robotsTxt({ sitemapUrl: `${SITE_ROOT_URL}sitemap.xml` }), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
