// Turns content records into page addresses. Pure functions: the site passes records from Astro's
// content collections, the tests pass the same files read from disk, so both agree on one rule set.
//
// A record is { id, type, kind?, parent?, ...shared fields, t: { [locale]: { title, nav?, summary,
// path? (pages), slug? (details), status } } }.

import { LOCALES } from '../i18n/locales.mjs';
import { SITE_BASE, SITE_URL } from '../site.config.mjs';
import { isDemoWhole } from './demo.mjs';

export const STATUSES = ['draft', 'published'];

/** Detail record types and the listing page each one belongs to. News resources sit under news. */
export const DETAIL_PARENT = {
  product: 'products',
  service: 'services',
  solution: 'solutions',
  customer_story: 'customers',
  resource: 'resources',
  job: 'careers',
};

export const parentPageOf = (record) => (record.type === 'resource' && record.kind === 'news' ? 'news' : DETAIL_PARENT[record.type]);

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PATH = /^(\/[a-z0-9]+(-[a-z0-9]+)*)*$/;

/** Site-relative address of a route path ('' is the site root). Never ends in a slash. */
export const hrefOf = (path) => `${SITE_BASE}/${path}`.replace(/\/$/, '') || '/';
/** Absolute address of a route path. */
export const absoluteOf = (path) => `${SITE_URL}${hrefOf(path)}`;

/**
 * Builds every published route. Throws on broken data so a bad record stops the build.
 * A record marked demo_whole (invented as a whole) gets no route unless showDemo is set: only the
 * dev server shows it (src/lib/demo.mjs).
 * Returns routes: { key, recordId, type, locale, prefix, path, parentKey }.
 */
export function buildRoutes(records, { showDemo = false } = {}) {
  const pages = new Map(records.filter((r) => r.type === 'page').map((r) => [r.id, r]));
  const routes = [];
  const seen = new Set();
  const add = (route) => {
    if (seen.has(route.path)) throw new Error(`Two records share the address ${route.path}`);
    seen.add(route.path);
    routes.push(route);
  };
  for (const record of records) {
    for (const { code, prefix } of LOCALES) {
      const tr = record.t?.[code];
      if (!tr) throw new Error(`${record.type} ${record.id} has no ${code} translation`);
      if (!STATUSES.includes(tr.status)) throw new Error(`${record.type} ${record.id} ${code}: bad status ${tr.status}`);
      if (!tr.title || !tr.summary) throw new Error(`${record.type} ${record.id} ${code}: title and summary are required`);
      if (tr.status !== 'published') continue;
      if (!showDemo && isDemoWhole(record)) continue;
      if (record.type === 'page') {
        if (typeof tr.path !== 'string' || !PATH.test(tr.path)) throw new Error(`page ${record.id} ${code}: bad path "${tr.path}"`);
        if (!showDemo && record.parent && isDemoWhole(pages.get(record.parent))) throw new Error(`page ${record.id} is real content, but its parent page ${record.parent} is marked demo_whole`);
        add({ key: `page:${record.id}`, recordId: record.id, type: 'page', locale: code, prefix, path: `${prefix}${tr.path}`, parentKey: record.parent ? `page:${record.parent}` : record.id === 'home' ? null : 'page:home' });
      } else {
        const parentId = parentPageOf(record);
        const parent = pages.get(parentId);
        if (!parent) throw new Error(`${record.type} ${record.id}: unknown parent page ${parentId}`);
        if (parent.t[code]?.status !== 'published') throw new Error(`${record.type} ${record.id} is published in ${code} but its listing page ${parentId} is not`);
        if (!showDemo && isDemoWhole(parent)) throw new Error(`${record.type} ${record.id} is real content, but its listing page ${parentId} is marked demo_whole`);
        if (!SLUG.test(tr.slug ?? '')) throw new Error(`${record.type} ${record.id} ${code}: bad slug "${tr.slug}"`);
        add({ key: `${record.type}:${record.id}`, recordId: record.id, type: record.type, locale: code, prefix, path: `${prefix}${parent.t[code].path}/${tr.slug}`, parentKey: `page:${parentId}` });
      }
    }
  }
  return routes;
}

/**
 * Old addresses of detail records whose slug changed (record field old_slugs: { [locale]: slug }).
 * Each one gets a small page that sends visitors on to the current address.
 * Returns { path, locale, to } with "to" the current route path.
 */
export function movedRoutes(records, routes) {
  const taken = new Set(routes.map((r) => r.path));
  const out = [];
  for (const record of records) {
    for (const [code, slug] of Object.entries(record.old_slugs ?? {})) {
      const current = routes.find((r) => r.key === `${record.type}:${record.id}` && r.locale === code);
      if (!current || !SLUG.test(slug)) continue;
      const path = `${current.path.slice(0, current.path.lastIndexOf('/'))}/${slug}`;
      if (path === current.path) continue;
      if (taken.has(path)) throw new Error(`${record.type} ${record.id}: old address ${path} belongs to another page`);
      taken.add(path);
      out.push({ path, locale: code, to: current.path });
    }
  }
  return out;
}

/** Index of routes by key and locale. */
export function routeIndex(routes) {
  const map = new Map();
  for (const r of routes) map.set(`${r.key}|${r.locale}`, r);
  return {
    get: (key, locale) => map.get(`${key}|${locale}`) ?? null,
    alternates: (key) => LOCALES.map((l) => map.get(`${key}|${l.code}`)).filter(Boolean),
  };
}
