// W3C TDM Reservation Protocol: text and data mining rights are reserved for the whole site.
import { SITE_ROOT_URL } from '../../site.config.mjs';
import { tdmrep } from '../../lib/robots.mjs';

export function GET() {
  return new Response(`${JSON.stringify(tdmrep({ siteRoot: SITE_ROOT_URL }), null, 2)}\n`, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
