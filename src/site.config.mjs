// Single source for brand names, domains, outside addresses and company settings. Pages,
// components, content placeholders and tests read these values; nothing below is repeated elsewhere.

/** Removes trailing slashes so joins stay predictable. */
const trim = (value) => value.replace(/\/+$/, '');

const env = typeof process !== 'undefined' ? process.env : {};

/** Product name, written exactly like this (lowercase, with a space). Never translated. */
export const PRODUCT_NAME = 'idp pass';

/** The identity product's own domain. Sign-in and gateway addresses are built from it. */
export const IDENTITY_DOMAIN = 'idpass.dev';

/** Address prefixes. They are configuration, so they can change without code edits. */
export const ADDRESS_PREFIX = {
  login: 'login',
  api: 'api',
};

/** Environments named in the project documents, in order of promotion. Production has no label. */
export const ENVIRONMENTS = ['alpha', 'beta', 'rc'];

/** Builds a host such as login.idpass.dev or login.beta.idpass.dev. */
export function identityHost(kind, environment) {
  const prefix = ADDRESS_PREFIX[kind];
  if (!prefix) throw new Error(`Unknown address kind: ${kind}`);
  return environment ? `${prefix}.${environment}.${IDENTITY_DOMAIN}` : `${prefix}.${IDENTITY_DOMAIN}`;
}

export const LOGIN_HOST = identityHost('login');
export const API_HOST = identityHost('api');

/** Keycloak realm named in the project documents. */
export const REALM = 'platform';

/**
 * Where this site is served. Production runs at the root of its own domain (owner's decision,
 * 1 Dec 2026): https://idpass.dev with no base path. Override with SITE_URL and SITE_BASE at build
 * time (for example SITE_BASE=/idpass.dev for a project-path preview).
 * SITE_BASE has no trailing slash ('' at a domain root); page addresses never end in a slash.
 */
export const SITE_URL = trim(env.SITE_URL || `https://${IDENTITY_DOMAIN}`);
export const SITE_BASE = (() => {
  const raw = (env.SITE_BASE ?? '').replace(/^\/+|\/+$/g, '');
  return raw ? `/${raw}` : '';
})();

/**
 * Search engine indexing (owner's decision, 1 Dec 2026). While false, every page carries
 * <meta name="robots" content="noindex, nofollow"> and the same for googlebot; robots.txt still allows
 * crawling so crawlers can read that tag. Set it to true when the owner says the site may be indexed.
 */
export const SEARCH_INDEXING = false;

/**
 * IndexNow key (Bing, Yandex and other engines). The key file public/<key>.txt holds the same value.
 * The deploy workflow sends the site's addresses to IndexNow only while SEARCH_INDEXING is true.
 */
export const INDEXNOW_KEY = '86ae5afd4be1fbfa91b1e75a154d920e';

/** Public address of the site root, with its trailing slash (the only address that has one). */
export const SITE_ROOT_URL = `${SITE_URL}${SITE_BASE}/`;

const GITHUB = 'https://github.com';
export const GITHUB_ORG = 'atonota';

export const REPOS = {
  // The product's own repository. On 30 Nov 2026 it was public, empty, with issues switched on.
  product: { name: `${GITHUB_ORG}/idpass`, url: `${GITHUB}/${GITHUB_ORG}/idpass` },
  // Where the product code lives today: the identity folder of the platform backend.
  current: { name: 'metafrappe/backend', path: 'identity', url: `${GITHUB}/metafrappe/backend/tree/main/identity` },
  corecore: { name: `${GITHUB_ORG}/corecore`, url: `${GITHUB}/${GITHUB_ORG}/corecore` },
  site: { name: `${GITHUB_ORG}/idpass.dev`, url: `${GITHUB}/${GITHUB_ORG}/idpass.dev` },
};

/** GitHub private vulnerability reporting form of the product repository. */
export const SECURITY_REPORT_URL = `${REPOS.product.url}/security/advisories/new`;

/**
 * Whether private vulnerability reporting is switched on for the product repository.
 * It was switched on for the product and corecore repositories and checked (enabled=true) on
 * 1 Dec 2026, so the trust centre shows no "not open yet" note. Set this to false only if GitHub
 * reports it as disabled again; the note then returns.
 */
export const SECURITY_REPORTING_OPEN = true;

/** The project's guideline site (Turkish): requirements, decisions and roadmap. */
const GUIDE = 'https://karacaismail.github.io/frappesetup/';
export const GUIDELINE = {
  url: GUIDE,
  productPage: `${GUIDE}atonota-login/`,
  promoDraft: `${GUIDE}atonota-login-tanitim/`,
  requirements: `${GUIDE}gereksinimler/`,
  roadmap: `${GUIDE}yol-haritasi/`,
  keycloak: `${GUIDE}rail-4-keycloak/`,
  decisions: `${GUIDE}kararlar/`,
};

/** Address of one requirement row on the guideline's requirements page. */
export const requirementUrl = (id) => `${GUIDELINE.requirements}#req-${id}`;

/** Sibling sites of the corecore SDK. */
export const CORECORE = {
  name: 'corecore',
  dev: { label: 'corecore.dev', url: 'https://corecore.dev' },
  app: { label: 'corecore.app', url: 'https://corecore.app' },
};

/** The holding that invested in corecore and idp pass. */
export const ATONOTA = { name: 'AtonotA', url: 'https://atonota.com' };

/**
 * Company settings from the owner's information architecture. All are empty on 30 Nov 2026:
 * the footer and the pages show a field only when it holds a verified value.
 */
export const COMPANY = {
  legal_company_name: '',
  registered_address: '',
  /** Real profile addresses only, for example { label: 'GitHub', url: '…' }. */
  social_links: [],
  /** Optional external status page. Shown in the trust centre only when set. */
  status_page_url: '',
};

/**
 * Contact channels. The contact form is rendered only when form_endpoint holds a real address.
 * Technical questions go to the product repository's issues, which are switched on.
 */
export const CONTACT_CHANNELS = {
  form_endpoint: '',
  technical_issues_url: `${REPOS.product.url}/issues`,
  site_issues_url: `${REPOS.site.url}/issues`,
};

/** Date of the status records the badges rely on (guideline status sections). */
export const STATUS_AS_OF = '2026-11-24';

/** Date this site's texts were last checked against the guideline. */
export const CONTENT_AS_OF = '2026-11-30';

/** Storage key for the theme choice (kept only in the visitor's browser). */
export const THEME_STORAGE_KEY = 'idpass-theme';

/**
 * Storage key for the cookie consent choice (kept only in the visitor's browser for 12 months). The
 * site loads no analytics or advertising service in any state; the choice is kept for future use.
 */
export const CONSENT_STORAGE_KEY = 'idpass-consent';

/** Hosting provider named in the legal drafts. */
export const HOSTING = {
  name: 'GitHub Pages',
  privacyUrl: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement',
};

/** Values the Markdown bodies may use as {{NAME}} placeholders. */
export const PLACEHOLDERS = {
  PRODUCT_NAME,
  IDENTITY_DOMAIN,
  LOGIN_HOST,
  API_HOST,
  REALM,
  PRODUCT_REPO: REPOS.product.name,
  CURRENT_REPO: REPOS.current.name,
  CORECORE_REPO: REPOS.corecore.name,
  HOSTING_NAME: HOSTING.name,
};

/** Outside addresses the Markdown bodies may link as ext:<key>. */
export const EXTERNAL_LINKS = {
  guideline: GUIDELINE.url,
  guidelineProduct: GUIDELINE.productPage,
  guidelinePromo: GUIDELINE.promoDraft,
  guidelineRequirements: GUIDELINE.requirements,
  guidelineRoadmap: GUIDELINE.roadmap,
  guidelineKeycloak: GUIDELINE.keycloak,
  guidelineDecisions: GUIDELINE.decisions,
  productRepo: REPOS.product.url,
  productIssues: CONTACT_CHANNELS.technical_issues_url,
  siteIssues: CONTACT_CHANNELS.site_issues_url,
  currentRepo: REPOS.current.url,
  corecoreRepo: REPOS.corecore.url,
  corecoreDev: CORECORE.dev.url,
  corecoreApp: CORECORE.app.url,
  securityReport: SECURITY_REPORT_URL,
  hostingPrivacy: HOSTING.privacyUrl,
  atonota: ATONOTA.url,
};
