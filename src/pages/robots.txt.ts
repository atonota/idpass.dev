// robots.txt: everything may be crawled; the generated sitemap lists the published pages.
import { SITE_ROOT_URL } from '../site.config.mjs';

export function GET() {
  return new Response(['User-agent: *', 'Allow: /', `Sitemap: ${SITE_ROOT_URL}sitemap.xml`, ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
