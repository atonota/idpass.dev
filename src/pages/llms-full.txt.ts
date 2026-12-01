// llms-full.txt: the main text of every published page, per language, for language models.
import { LOCALES } from '../i18n/locales.mjs';
import { PRODUCT_NAME } from '../site.config.mjs';
import { loadSite, type Locale } from '../lib/content';
import { absoluteOf } from '../lib/routes.mjs';
import { recordText } from '../lib/seo';

export async function GET() {
  const site = await loadSite();
  const out = [`# ${PRODUCT_NAME}: full text`, ''];
  for (const l of LOCALES) {
    for (const route of site.routes.filter((r: any) => r.locale === l.code && r.key !== 'page:thank_you')) {
      const record = site.byKey.get(route.key)!;
      const tr = record.t[l.code as Locale];
      out.push(`## ${tr.title}`, '', `URL: ${absoluteOf(route.path)}`, `Language: ${l.code}`, '', tr.summary, '', recordText(site, record, l.code as Locale), '');
    }
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
