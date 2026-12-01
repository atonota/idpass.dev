// robots.txt. While sample content remains (public demo mode), no crawler may index the site; after
// that, everything may be crawled and the generated sitemap lists the published pages.
import { SITE_ROOT_URL } from '../site.config.mjs';
import { loadSite } from '../lib/content';

export async function GET() {
  const site = await loadSite();
  const rules = site.demo ? ['User-agent: *', 'Disallow: /'] : ['User-agent: *', 'Allow: /'];
  return new Response([...rules, `Sitemap: ${SITE_ROOT_URL}sitemap.xml`, ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
