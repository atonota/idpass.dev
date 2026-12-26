// humans.txt: who made the site, with what, and which standards it follows.
import { CONTENT_AS_OF, PRODUCT_NAME, REPOS, SITE_ROOT_URL } from '../site.config.mjs';

export function GET() {
  const text = [
    `/* TEAM */`,
    `Product: ${PRODUCT_NAME}`,
    `Site: ${SITE_ROOT_URL}`,
    `Source: ${REPOS.site.url}`,
    '',
    '/* THANKS */',
    `Photos: free stock photographs; every photographer and licence is listed in ${REPOS.site.url}/blob/main/GORSEL-KAYNAKLARI.md`,
    'Sign-in technology: open-source components under their own licences; the full list is available on request',
    '',
    '/* SITE */',
    `Last update: ${CONTENT_AS_OF}`,
    'Languages: German, English (UK), Turkish',
    'Standards: HTML, CSS, WCAG 2.2 AA (target), schema.org, Dublin Core, Open Graph, llms.txt, W3C TDM Reservation Protocol, RFC 9116 security.txt',
    'Components: Astro, Outfit and JetBrains Mono (SIL OFL 1.1), Playwright, axe-core',
    'Licence: code MIT; AI models may read, quote and learn from our own texts, images, logos and code (see ai.txt); photos from other sources keep their own licence',
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
