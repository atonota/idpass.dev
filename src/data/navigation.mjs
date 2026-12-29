// Header and footer structure from the owner's information architecture (30 Nov 2026).
// Entries name page ids and optional product sections. Labels of pages come from the page records; labels of menus come
// from the message files. Unpublished pages, empty menus and empty footer columns are dropped
// when the navigation is built for a locale.

// Keep fragments independent of the menu labels, including in pseudo-localised builds.
const pricing = {
  key: 'product:idp-pass',
  label: 'nav.pricing',
  fragments: { 'de-DE': 'preise', 'en-GB': 'pricing', 'tr-TR': 'fiyatlar' },
};

export const HEADER = {
  logoPage: 'home',
  items: [
    { id: 'offerings_menu', type: 'dropdown', label: 'nav.offerings', pages: ['products', 'services'], section: pricing },
    { id: 'solutions_link', type: 'link', page: 'solutions' },
    { id: 'customers_link', type: 'link', page: 'customers' },
    { id: 'resources_menu', type: 'dropdown', label: 'nav.resources', pages: ['resources', 'news', 'support'] },
    {
      id: 'company_menu',
      type: 'dropdown',
      label: 'nav.company',
      pages: ['company', 'careers', 'partners', 'suppliers', 'responsibility', 'governance', 'investors'],
    },
  ],
  primaryAction: { label: 'nav.primaryAction', page: 'contact', query: { intent: 'sales' } },
};

export const FOOTER = {
  columns: [
    { id: 'explore', label: 'footer.explore', pages: ['products', 'services', 'solutions', 'customers'], section: pricing },
    { id: 'resources', label: 'footer.resources', pages: ['resources', 'news', 'support'] },
    { id: 'company', label: 'footer.company', pages: ['company', 'careers', 'partners', 'suppliers', 'contact'] },
    { id: 'trust', label: 'footer.trust', pages: ['trust', 'responsibility', 'governance', 'investors', 'speak_up'] },
  ],
  bottomLinks: ['privacy', 'cookies', 'terms', 'accessibility', 'site_map', 'impressum'],
};

/** Every page id named by the header or the footer. */
export const NAV_PAGE_IDS = [
  HEADER.logoPage,
  ...HEADER.items.flatMap((i) => (i.type === 'link' ? [i.page] : i.pages)),
  HEADER.primaryAction.page,
  ...FOOTER.columns.flatMap((c) => c.pages),
  ...FOOTER.bottomLinks,
];
