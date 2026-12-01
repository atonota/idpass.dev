// ai.txt: the site's text and photos may not be used for training AI models (owner's decision).
import { SITE_ROOT_URL } from '../site.config.mjs';
import { aiTxt } from '../lib/robots.mjs';

export function GET() {
  return new Response(aiTxt({ siteRoot: SITE_ROOT_URL }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
