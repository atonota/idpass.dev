// Plans the full-width photo bands of a page (HAREKET.md section 6). Every landing, listing and detail
// page gets a closing band; long pages get a second band between their major sections. Each band has
// its own photo (never one the page already shows), its own heading and one clear next step that fits
// the page: contact, demo, product, careers or investor relations. Layouts vary by rule.
import { t } from '../i18n/index.mjs';
import { PRODUCT_NAME } from '../site.config.mjs';
import { offsetOf } from './hues.mjs';
import type { Locale, Site, SiteRecord } from './content';

export type BandLayout = 'left' | 'right' | 'center' | 'split';
export type Intent = 'contact' | 'demo' | 'product' | 'careers' | 'investors';
export type BandPlan = {
  id: string;
  image: string;
  title: string;
  text: string;
  action: { href: string; label: string };
  layout: BandLayout;
  stat?: { value: string; label: string };
};

/** Scene photos for bands, in a fixed order. Portraits and product shots are never used. */
export const BAND_PHOTOS = [
  'home-band-office',
  'gallery-team-cheer',
  'home-team-table',
  'gallery-focus-work',
  'office-germany',
  'home-sign-in-cafe',
  'office-united-kingdom',
  'news-new-office',
  'office-turkiye',
  'home-developer-screens',
];
const LAYOUTS: BandLayout[] = ['left', 'right', 'center', 'split'];

/** Pages that carry no band: the form page itself, the thank-you page and the site map. */
export const NO_BAND = new Set(['page:contact', 'page:thank_you', 'page:site_map']);

/** The next step that fits a page. */
export function intentOf(record: SiteRecord): Intent {
  const key = `${record.type}:${record.id}`;
  if (record.type === 'job') return 'careers';
  if (['page:governance', 'page:company', 'page:responsibility'].includes(key)) return 'investors';
  if (['product', 'solution', 'service'].includes(record.type) || ['page:products', 'page:solutions', 'page:services'].includes(key)) return 'demo';
  if (['resource', 'customer_story'].includes(record.type) || ['page:resources', 'page:news', 'page:customers', 'page:partners'].includes(key)) return 'product';
  return 'contact';
}

/** The second band of a long page asks for the other common next step. */
const SECOND: Record<Intent, Intent> = { contact: 'product', demo: 'contact', product: 'demo', careers: 'contact', investors: 'contact' };

function actionOf(site: Site, record: SiteRecord, intent: Intent, locale: Locale) {
  const contact = site.mustHref('page:contact', locale);
  const label = t(locale, `band.${intent}.action`, { product: PRODUCT_NAME });
  const product = ['product', 'service', 'solution'].includes(record.type) ? `&${record.type}_id=${record.id}` : '';
  switch (intent) {
    case 'demo':
      return { href: `${contact}?intent=demo${product}`, label };
    case 'product':
      return { href: site.mustHref('product:idp-pass', locale), label };
    case 'careers':
      return { href: site.mustHref('page:careers', locale), label };
    case 'investors': {
      const href = site.href('page:investors', locale);
      return href ? { href, label } : null;
    }
    default:
      return { href: `${contact}?intent=${product ? 'sales' : 'general'}${product}`, label };
  }
}

/**
 * The bands of one page, in page order. used: photo ids the page already shows. cta: the page's own
 * call-to-action section; its heading and text become the closing band, so the page asks once.
 * long: the page has a second group of sections, so a band goes between them.
 */
export function bandsFor(site: Site, record: SiteRecord, locale: Locale, path: string, opts: { used?: string[]; cta?: any; long?: boolean } = {}): { middle: BandPlan | null; closing: BandPlan | null } {
  const key = `${record.type}:${record.id}`;
  if (NO_BAND.has(key)) return { middle: null, closing: null };
  // The record's own photo and gallery are always on its page.
  const used = new Set([...(opts.used ?? []), (record as any).image, ...(((record as any).gallery as string[]) ?? [])].filter(Boolean));
  const start = offsetOf(path);
  const photos = [...BAND_PHOTOS.slice(start % BAND_PHOTOS.length), ...BAND_PHOTOS.slice(0, start % BAND_PHOTOS.length)].filter((p) => !used.has(p));
  const L = (v: any) => (v && typeof v === 'object' ? (v[locale] ?? '') : (v ?? ''));
  const plan = (n: number, intent: Intent, own?: any): BandPlan | null => {
    let action = actionOf(site, record, intent, locale);
    if (!action) {
      intent = 'contact';
      action = actionOf(site, record, intent, locale)!;
    }
    const layout = LAYOUTS[(start + n) % LAYOUTS.length];
    const title = L(own?.title) || t(locale, `band.${intent}.title`, { product: PRODUCT_NAME });
    const text = L(own?.lead) || t(locale, `band.${intent}.text`, { product: PRODUCT_NAME });
    if (own?.action && L(own.action)) action = { ...action, label: L(own.action) };
    if (own?.intent && intent === 'contact') action = { ...action, href: `${site.mustHref('page:contact', locale)}?intent=${own.intent}` };
    const image = photos[n];
    if (!image) return null;
    return {
      id: n === 0 ? 'band-close' : 'band-mid',
      image,
      title,
      text,
      action,
      layout,
      stat: layout === 'split' ? { value: t(locale, 'band.stat.value'), label: t(locale, 'band.stat.label') } : undefined,
    };
  };
  const intent = intentOf(record);
  const closing = plan(0, intent, opts.cta);
  const middle = opts.long ? plan(1, SECOND[intent]) : null;
  return { middle, closing };
}
