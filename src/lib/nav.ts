// Header, footer, language selector and relation lists, built per locale from the owner's navigation
// structure and the published records. Unpublished pages, empty menus and empty columns drop out.
import { FOOTER, HEADER } from '../data/navigation.mjs';
import { LOCALES } from '../i18n/locales.mjs';
import { t } from '../i18n/index.mjs';
import { keyOf, type Locale, type Site, type SiteRecord } from './content';

export type NavLink = { id: string; key: string; href: string; label: string };

export function pageLink(site: Site, id: string, locale: Locale): NavLink | null {
  const key = `page:${id}`;
  const href = site.href(key, locale);
  const record = site.byKey.get(key);
  if (!href || !record) return null;
  return { id, key, href, label: record.t[locale].nav ?? record.t[locale].title };
}

export function headerModel(site: Site, locale: Locale) {
  const items = HEADER.items
    .map((item: any) => {
      if (item.type === 'link') {
        const link = pageLink(site, item.page, locale);
        return link ? { type: 'link' as const, id: item.id, link } : null;
      }
      const links = item.pages.map((id: string) => pageLink(site, id, locale)).filter(Boolean) as NavLink[];
      return links.length ? { type: 'dropdown' as const, id: item.id, label: t(locale, item.label), links } : null;
    })
    .filter(Boolean) as Array<{ type: 'link'; id: string; link: NavLink } | { type: 'dropdown'; id: string; label: string; links: NavLink[] }>;
  const contact = pageLink(site, HEADER.primaryAction.page, locale);
  const query = new URLSearchParams(HEADER.primaryAction.query).toString();
  return {
    home: pageLink(site, HEADER.logoPage, locale),
    items,
    primary: contact ? { label: t(locale, HEADER.primaryAction.label), href: `${contact.href}?${query}` } : null,
  };
}

export function footerModel(site: Site, locale: Locale) {
  const columns = FOOTER.columns
    .map((c: any) => ({ id: c.id, label: t(locale, c.label), links: c.pages.map((id: string) => pageLink(site, id, locale)).filter(Boolean) as NavLink[] }))
    .filter((c) => c.links.length);
  // The German imprint is a legal duty for a German-facing site; it joins the bottom links where it is published.
  const bottom = [...FOOTER.bottomLinks, 'impressum'].map((id) => pageLink(site, id, locale)).filter(Boolean) as NavLink[];
  return { columns, bottom };
}

/** Language options for one record: the same record id in every locale, in the owner's order. */
export function languageOptions(site: Site, key: string | null, locale: Locale) {
  return LOCALES.map((l) => ({
    code: l.code as Locale,
    name: l.name,
    current: l.code === locale,
    href: site.href(key ?? 'page:home', l.code as Locale),
  }));
}

const ID_FIELD: Record<string, string> = { product: 'product_ids', service: 'service_ids', solution: 'solution_ids' };

/**
 * Records of one type related to a record: ids the record names itself plus records that name it.
 * Only records published in the locale count. News resources are left out of resource lists.
 */
export function related(site: Site, record: SiteRecord, type: string, locale: Locale): SiteRecord[] {
  const forwardIds: string[] = ID_FIELD[type] ? (record as any)[ID_FIELD[type]] ?? [] : [];
  const backField = ID_FIELD[record.type];
  const found = site.records.filter((r) => {
    if (r.type !== type || keyOf(r) === keyOf(record)) return false;
    if (type === 'resource' && r.kind === 'news') return false;
    if (!site.href(keyOf(r), locale)) return false;
    return forwardIds.includes(r.id) || (backField ? ((r as any)[backField] ?? []).includes(record.id) : false);
  });
  return found;
}

/** Every capability of every product, by id. */
export function capabilityIndex(site: Site) {
  const map = new Map<string, any>();
  for (const r of site.records) for (const c of (r as any).capabilities ?? []) map.set(c.id, c);
  return map;
}
