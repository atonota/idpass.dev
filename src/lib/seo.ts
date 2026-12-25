// Search and sharing metadata for one page: Open Graph and X cards, Dublin Core, schema.org JSON-LD
// and the page's dates. Every value comes from the same records and messages as the visible page:
// no invented ratings or reviews (testimonials are sample content and get no Review markup).
import { getImage } from 'astro:assets';
import glossary from '../i18n/glossary.json';
import { LOCALES } from '../i18n/locales.mjs';
import { t } from '../i18n/index.mjs';
import { COMPANY, CONTENT_AS_OF, PRODUCT_NAME, SHOW_STATUS, SITE_ROOT_URL, SITE_URL } from '../site.config.mjs';
import { fillText, keyOf, type Locale, type Route, type Site, type SiteRecord } from './content';
import { crumbsFor } from './crumbs';
import { gravityOf, photo } from './photos';
import { absoluteOf, hrefOf } from './routes.mjs';

/** Branded default share image (navy ground, the six pastel squares; no text). */
export const DEFAULT_SHARE_IMAGE = { path: 'brand/og-default.png', width: 1200, height: 630 };
/** Square brand icon used as the organisation logo and in the web app manifest. */
export const BRAND_ICON = { path: 'brand/icon-512.png', width: 512, height: 512 };

/** Length range of a search result description (search engines show about this much; se_missing.md 4.3). */
export const DESCRIPTION_RANGE = { min: 70, max: 160 } as const;

/**
 * Fits a page summary into the description range. Whole sentences are kept while they fit; when the
 * first sentence alone is longer, the text is cut at the last word that fits and ends with an ellipsis.
 * Shorter texts are returned as they are: their summaries are written long enough in the records.
 */
export function metaDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= DESCRIPTION_RANGE.max) return clean;
  let kept = '';
  for (const sentence of clean.split(/(?<=[.!?])\s+/)) {
    const next = kept ? `${kept} ${sentence}` : sentence;
    if (next.length > DESCRIPTION_RANGE.max) break;
    kept = next;
  }
  if (kept.length >= DESCRIPTION_RANGE.min) return kept;
  const room = clean.slice(0, DESCRIPTION_RANGE.max);
  const cut = room.slice(0, room.lastIndexOf(' ')).replace(/[\s,;:.\-]+$/, '');
  return `${cut}\u2026`;
}

const ORG_ID = `${SITE_ROOT_URL}#organization`;
const SITE_ID = `${SITE_ROOT_URL}#website`;
const publisherName = () => COMPANY.legal_company_name || PRODUCT_NAME;
const absoluteAsset = (src: string) => `${SITE_URL}${src}`;
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

/** The page's date for DC.date and article dates: the record's own date, else the content check date. */
export function pageDate(record: SiteRecord | undefined, locale: Locale): string {
  return (record?.t[locale]?.date as string | undefined) ?? (record as any)?.date ?? CONTENT_AS_OF;
}

/** Questions and answers of the page's FAQ: <details><summary> blocks in the body and FAQ sections. */
export function faqOf(site: Site, record: SiteRecord, locale: Locale) {
  const html = site.body(record, locale);
  const inBody = [...html.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => ({ question: plain(m[1]), answer: plain(m[2]) }));
  const inSections = ((record as any).sections ?? [])
    .filter((s: any) => s.type === 'faq')
    .flatMap((s: any) => s.items.map((it: any) => ({ question: fillText(it.q[locale]), answer: fillText(it.a[locale]) })));
  return [...inBody, ...inSections];
}

/** Share image of a page: its own photo cropped to 1200 x 630, or the branded default. */
export async function shareImage(record: SiteRecord | undefined, locale: Locale) {
  const id: string | undefined = (record as any)?.image;
  if (!id) return { url: absoluteOf(DEFAULT_SHARE_IMAGE.path), width: DEFAULT_SHARE_IMAGE.width, height: DEFAULT_SHARE_IMAGE.height, alt: t(locale, 'seo.defaultImageAlt', { product: PRODUCT_NAME }) };
  const p = photo(id);
  const image = await getImage({ src: p.image, width: 1200, height: 630, fit: 'cover', position: gravityOf(p.focus), format: 'jpg', quality: 80 });
  return { url: absoluteAsset(image.src), width: 1200, height: 630, alt: p.alt[locale] };
}

const LISTING_PAGES = new Set(['products', 'services', 'solutions', 'customers', 'resources', 'news', 'careers']);

function pageType(record: SiteRecord | undefined, faq: unknown[]) {
  if (record?.type === 'page' && record.id === 'company') return 'AboutPage';
  if (record?.type === 'page' && record.id === 'contact') return 'ContactPage';
  if (record?.type === 'page' && LISTING_PAGES.has(record.id)) return 'CollectionPage';
  if (faq.length) return 'FAQPage';
  return 'WebPage';
}

const EMPLOYMENT: Array<[RegExp, string]> = [
  [/voll|full|tam/i, 'FULL_TIME'],
  [/teil|part|yarı/i, 'PART_TIME'],
];

/** Everything the page head needs for search and sharing. */
export async function pageMeta(site: Site, route: Route | null, record: SiteRecord | undefined, locale: Locale, title: string, description: string) {
  const url = route ? absoluteOf(route.path) : SITE_ROOT_URL;
  const tr = record?.t[locale];
  const image = await shareImage(record, locale);
  const date = pageDate(record, locale);
  const faq = record && route ? faqOf(site, record, locale) : [];
  const isArticle = record?.type === 'resource' || record?.type === 'customer_story';
  const alternates = route ? site.index.alternates(route.key).filter((r: any) => r.locale !== locale) : [];

  const og = {
    type: isArticle ? 'article' : 'website',
    title,
    description,
    url,
    image,
    locale: locale.replace('-', '_'),
    alternateLocales: alternates.map((r: any) => String(r.locale).replace('-', '_')),
    siteName: PRODUCT_NAME,
    published: isArticle && (tr?.date || (record as any)?.date) ? date : null,
  };

  // Status words stay out of the page subject while the status system is hidden (SHOW_STATUS).
  const STATUS_TERMS = new Set(['not-live', 'ready', 'in-development', 'planned']);
  const subject = (glossary.terms as Array<Record<string, string>>)
    .filter((term) => SHOW_STATUS || !STATUS_TERMS.has(term.id))
    .map((term) => term[locale])
    .filter(Boolean)
    .join('; ');
  const dc = {
    title,
    description,
    creator: publisherName(),
    publisher: publisherName(),
    subject: `${PRODUCT_NAME}; ${subject}`,
    date,
    type: 'Text',
    format: 'text/html',
    identifier: url,
    language: locale,
    rights: t(locale, 'seo.rights'),
    modified: (tr?.date as string | undefined) ?? (record as any)?.date ?? CONTENT_AS_OF,
  };

  // schema.org graph: organisation, website, this page and its breadcrumbs, plus the record's own type.
  const pageId = `${url}#webpage`;
  const graph: any[] = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: publisherName(),
      url: SITE_ROOT_URL,
      logo: { '@type': 'ImageObject', url: absoluteOf(BRAND_ICON.path), width: BRAND_ICON.width, height: BRAND_ICON.height },
      ...(COMPANY.social_links.length ? { sameAs: COMPANY.social_links.map((l: any) => l.url) } : {}),
    },
    { '@type': 'WebSite', '@id': SITE_ID, url: SITE_ROOT_URL, name: PRODUCT_NAME, inLanguage: LOCALES.map((l) => l.code), publisher: { '@id': ORG_ID } },
  ];
  const crumbs = route && route.key !== 'page:home' ? crumbsFor(site, route) : [];
  const webpage: any = {
    '@type': pageType(record, faq),
    '@id': pageId,
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { '@id': SITE_ID },
    publisher: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: image.url, width: image.width, height: image.height },
    dateModified: dc.modified,
  };
  if (crumbs.length) webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
  if (webpage['@type'] === 'FAQPage') webpage.mainEntity = faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } }));
  graph.push(webpage);
  if (crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: c.href ? `${SITE_URL}${c.href}` : url })),
    });
  }

  if (record && route && record.type !== 'page') {
    const base = { name: tr!.title, description: tr!.summary, url, image: image.url, inLanguage: locale, mainEntityOfPage: { '@id': pageId } };
    // A cloud estimate cannot be purchased and must not appear as an offer.
    const pricing: any[] = 'cloudPricing' in record ? [] : ((record as any).pricing ?? []);
    const offers = pricing
      .filter((p) => p.price !== null && p.price !== undefined)
      .map((p) => ({ '@type': 'Offer', name: p.name[locale], price: String(p.price), priceCurrency: 'EUR', url: `${absoluteOf(site.index.get('page:contact', locale)!.path)}?intent=sales&${record.type}_id=${record.id}` }));
    if (record.type === 'product') {
      graph.push({ '@type': 'SoftwareApplication', '@id': `${url}#product`, ...base, applicationCategory: 'SecurityApplication', operatingSystem: 'Web', publisher: { '@id': ORG_ID }, ...(offers.length ? { offers } : {}) });
    } else if (record.type === 'service') {
      graph.push({ '@type': 'Service', '@id': `${url}#service`, ...base, serviceType: tr!.title, provider: { '@id': ORG_ID }, ...(offers.length ? { offers } : {}) });
    } else if (record.type === 'job' && !(record as any).demo && !tr!.demo) {
      // Job posting data only for real openings: a sample job advert must not reach job search.
      const employment = EMPLOYMENT.find(([re]) => re.test(tr!.employment ?? ''))?.[1];
      graph.push({
        '@type': 'JobPosting',
        '@id': `${url}#job`,
        title: tr!.title,
        description: `<p>${tr!.summary}</p>${site.body(record, locale)}`,
        datePosted: date,
        ...(employment ? { employmentType: employment } : {}),
        hiringOrganization: { '@id': ORG_ID },
        jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: tr!.location ?? '' } },
        url,
        inLanguage: locale,
      });
    } else if (isArticle) {
      graph.push({
        '@type': record.kind === 'news' ? 'NewsArticle' : 'Article',
        '@id': `${url}#article`,
        headline: tr!.title.slice(0, 110),
        description: tr!.summary,
        image: [image.url],
        datePublished: date,
        dateModified: dc.modified,
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: { '@id': pageId },
        inLanguage: locale,
        url,
      });
    }
  }

  // "<" never appears raw inside the script element.
  const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return { og, dc, jsonld };
}

/** Plain main text of a published record in one locale (for llms-full.txt), one block per line. */
export function recordText(site: Site, record: SiteRecord, locale: Locale) {
  return site
    .body(record, locale)
    .split(/<\/(?:p|h[1-6]|li|summary|tr|details|figcaption)>/)
    .map(plain)
    .filter(Boolean)
    .join('\n');
}

export { keyOf, hrefOf };
