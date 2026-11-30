// security.txt (RFC 9116): where to report vulnerabilities. Expires is set from the build date.
import { LOCALES } from '../../i18n/locales.mjs';
import { SECURITY_REPORT_URL, SITE_ROOT_URL } from '../../site.config.mjs';
import { loadSite } from '../../lib/content';
import { absoluteOf } from '../../lib/routes.mjs';

export async function GET() {
  const site = await loadSite();
  const policy = LOCALES.map((l) => site.index.get('page:trust', l.code)).filter(Boolean);
  const expires = new Date(Date.now() + 300 * 24 * 3600 * 1000);
  expires.setUTCHours(0, 0, 0, 0);
  const lines = [
    `Contact: ${SECURITY_REPORT_URL}`,
    `Expires: ${expires.toISOString()}`,
    `Canonical: ${SITE_ROOT_URL}.well-known/security.txt`,
    ...policy.map((r: any) => `Policy: ${absoluteOf(r.path)}#report`),
    'Preferred-Languages: de, en, tr',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
