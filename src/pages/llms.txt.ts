// llms.txt (llmstxt.org): a short guide for language models with every published page per language.
// llms-full.txt carries the main text of the same pages.
import { LOCALES } from '../i18n/locales.mjs';
import { PRODUCT_NAME, SHOW_STATUS, SITE_ROOT_URL } from '../site.config.mjs';
import { loadSite, type Locale } from '../lib/content';
import { absoluteOf } from '../lib/routes.mjs';
import { t } from '../i18n/index.mjs';

export async function GET() {
  const site = await loadSite();
  const home = site.byKey.get('page:home')!;
  const lines = [`# ${PRODUCT_NAME}`, '', `> ${home.t['en-GB'].summary}`, '', ...(SHOW_STATUS ? [t('en-GB', 'notice.notLive', { product: PRODUCT_NAME }), ''] : [])];
  lines.push('The site is published in German (default), British English and Turkish. Customer stories, people, prices and news are sample content.', '');
  lines.push(`Search engines, AI assistants and language models may read, quote and learn from our own content on these pages, including for model training: the texts, our own images and logos, and the code. Photos from other sources keep the licence of their source (see ${SITE_ROOT_URL}ai.txt).`, '');
  for (const l of LOCALES) {
    lines.push(`## ${l.name}`, '');
    for (const route of site.routes.filter((r: any) => r.locale === l.code && r.key !== 'page:thank_you')) {
      const tr = site.byKey.get(route.key)!.t[l.code as Locale];
      lines.push(`- [${tr.title}](${absoluteOf(route.path)}): ${tr.summary}`);
    }
    lines.push('');
  }
  lines.push('## Optional', '', `- [Full text of every page](${SITE_ROOT_URL}llms-full.txt): the main text of the pages listed above.`, `- [Sitemap](${SITE_ROOT_URL}sitemap.xml): every published address with its language versions.`, `- [Plain address list](${SITE_ROOT_URL}sitemap.txt): the same addresses, one per line.`, `- [Who made this site](${SITE_ROOT_URL}humans.txt): team, technology and standards.`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
