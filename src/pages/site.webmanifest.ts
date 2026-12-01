// Web app manifest: name, colours and the brand icons. Start page is the German home page.
import { DEFAULT_LOCALE } from '../i18n/locales.mjs';
import { PRODUCT_NAME } from '../site.config.mjs';
import { loadSite } from '../lib/content';
import { hrefOf } from '../lib/routes.mjs';

export async function GET() {
  const site = await loadSite();
  const home = site.index.get('page:home', DEFAULT_LOCALE)!;
  const manifest = {
    name: PRODUCT_NAME,
    short_name: PRODUCT_NAME,
    lang: DEFAULT_LOCALE,
    start_url: hrefOf(home.path),
    scope: hrefOf(''),
    display: 'browser',
    // Brand navy and the light paper ground of tokens.css (a manifest cannot read CSS variables).
    theme_color: '#141829',
    background_color: '#f5f2ea',
    icons: [
      { src: hrefOf('brand/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: hrefOf('brand/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: hrefOf('brand/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
}
