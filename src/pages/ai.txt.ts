// ai.txt: AI models may read, quote and learn from the site's own content (owner's decision, 26 Dec 2026).
import { SITE_ROOT_URL } from '../site.config.mjs';
import { aiTxt } from '../lib/robots.mjs';

export function GET() {
  return new Response(aiTxt({ siteRoot: SITE_ROOT_URL }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
