// robots.txt: search crawlers allowed, training crawlers disallowed, sitemap listed (src/lib/robots.mjs).
import { SITE_ROOT_URL } from '../site.config.mjs';
import { robotsTxt } from '../lib/robots.mjs';

export function GET() {
  return new Response(robotsTxt({ siteRoot: SITE_ROOT_URL }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
