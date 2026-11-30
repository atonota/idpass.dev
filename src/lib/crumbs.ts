// Breadcrumbs from the parent chain of a route, ending with the current page (no link).
import type { Locale, Route, Site } from './content';
import { hrefOf } from './routes.mjs';

export function crumbsFor(site: Site, route: Route) {
  const chain: Route[] = [];
  let key: string | null = route.parentKey;
  while (key) {
    const parent = site.index.get(key, route.locale) as Route | null;
    if (!parent) break;
    chain.unshift(parent);
    key = parent.parentKey;
  }
  const label = (r: Route) => {
    const rec = site.byKey.get(r.key)!;
    return rec.t[r.locale as Locale].nav ?? rec.t[r.locale as Locale].title;
  };
  return [...chain.map((r) => ({ label: label(r), href: hrefOf(r.path) })), { label: label(route) }];
}
