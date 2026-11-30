// Machine sitemap generated from the published records of every locale, with hreflang alternates
// and x-default (German). Drafts, the root redirect, the thank-you page and the 404 page stay out.
import { DEFAULT_LOCALE } from '../i18n/locales.mjs';
import { loadSite } from '../lib/content';
import { absoluteOf } from '../lib/routes.mjs';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export async function GET() {
  const site = await loadSite();
  const routes = site.routes.filter((r: any) => r.key !== 'page:thank_you');
  const urls = routes.map((r: any) => {
    const alternates = site.index.alternates(r.key);
    const xDefault = alternates.find((a: any) => a.locale === DEFAULT_LOCALE);
    const links = [
      ...alternates.map((a: any) => `    <xhtml:link rel="alternate" hreflang="${a.locale}" href="${escape(absoluteOf(a.path))}"/>`),
      ...(xDefault ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(absoluteOf(xDefault.path))}"/>`] : []),
    ];
    return [`  <url>`, `    <loc>${escape(absoluteOf(r.path))}</loc>`, ...links, `  </url>`].join('\n');
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
