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
  // Owner's decision, 3 Dec 2026: the sign-in host is pass.<domain>; the API gateway stays api.<domain>.
  login: 'pass',
  api: 'api',
};

/** Environments named in the project documents, in order of promotion. Production has no label. */
export const ENVIRONMENTS = ['alpha', 'beta', 'rc'];

/** Builds a host such as pass.idpass.dev or pass.beta.idpass.dev. */
export function identityHost(kind, environment) {
  const prefix = ADDRESS_PREFIX[kind];
  if (!prefix) throw new Error(`Unknown address kind: ${kind}`);
  return environment ? `${prefix}.${environment}.${IDENTITY_DOMAIN}` : `${prefix}.${IDENTITY_DOMAIN}`;
}

export const LOGIN_HOST = identityHost('login');
export const API_HOST = identityHost('api');

/** Tenant (sign-in area) named in the project documents. */
export const TENANT = 'platform';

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
 * Search engine indexing. Owner's decision, 24 Dec 2026: the site is open to search engines.
 * While false, every page carries <meta name="robots" content="noindex, nofollow"> and the same for
 * googlebot. While true, only the thank you, 404 and root redirect pages say noindex.
 */
export const SEARCH_INDEXING = true;

/**
 * IndexNow key (Bing, Yandex and other engines). The key file public/<key>.txt holds the same value.
 * The deploy workflow sends the site's addresses to IndexNow only while SEARCH_INDEXING is true.
 */
export const INDEXNOW_KEY = '86ae5afd4be1fbfa91b1e75a154d920e';

/** Public address of the site root, with its trailing slash (the only address that has one). */
export const SITE_ROOT_URL = `${SITE_URL}${SITE_BASE}/`;

const GITHUB = 'https://github.com';
export const GITHUB_ORG = 'atonota';
/** The GitHub organisation: the public home of the code (schema.org sameAs). */
export const GITHUB_ORG_URL = `${GITHUB}/${GITHUB_ORG}`;

export const REPOS = {
  // The product's own repository. On 30 Nov 2026 it was public, empty, with issues switched on.
  product: { name: `${GITHUB_ORG}/idpass`, url: `${GITHUB}/${GITHUB_ORG}/idpass` },
  corecore: { name: `${GITHUB_ORG}/corecore`, url: `${GITHUB}/${GITHUB_ORG}/corecore` },
  site: { name: `${GITHUB_ORG}/idpass.dev`, url: `${GITHUB}/${GITHUB_ORG}/idpass.dev` },
};

/**
 * Commit of the product repository that the fact pages were checked against (26 Dec 2026). Source
 * links on those pages point to files at this commit, so a link always shows what was checked.
 */
export const PRODUCT_FACTS_COMMIT = 'f1813a69e1db87e31a5157e602192a47852ebf55';

/** Official documentation of the services the comparison page names (checked 26 Dec 2026). */
export const VENDOR_DOCS = {
  auth0: 'https://auth0.com/docs',
  oktaDeveloper: 'https://developer.okta.com/docs',
  oktaHelp: 'https://help.okta.com',
  okta: 'https://www.okta.com',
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
  // Owner's data, relayed on 26 Dec 2026: the same legal name as the corecore sites (atonota/corecore.dev).
  legal_company_name: 'AtonotA Arge Teknolojileri A.Ş.',
  registered_address:
    'Woop Point Hazır Ofis Hizmetleri A.Ş. Deposite Şubesi, İkitelli OSB Mah., Giyim Sanatkarları 1A Blok Sk., Giyim Sanatkarları Tic. Merkezi 1A Blok No:1 A-Blok 1B023, 34490 Başakşehir, İstanbul, Türkiye',
  // Shown on the legal notice only; the same owner's data as the corecore sites.
  tax_office: 'Halkalı Vergi Dairesi',
  tax_number: '5050332467',
  /** The only contact address, for every language (owner's decision, 27 Dec 2026). */
  support_email: 'support@idpass.dev',
  /** Real profile addresses only, for example { label: 'GitHub', url: '…' }. */
  social_links: [
    { label: 'GitHub', url: GITHUB_ORG_URL },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/atonota/' },
    { label: 'YouTube', url: 'https://www.youtube.com/@atonota' },
  ],
  /** Optional external status page. Shown in the trust centre only when set. */
  status_page_url: '',
};

/**
 * Contact channels. The forms are rendered only when form_endpoint holds a real address; until then
 * every page shows COMPANY.support_email in their place (owner's decision, 27 Dec 2026). FORM_ENDPOINT
 * sets the address for one run, so the form tests can check the form (npm run test:form).
 * Technical questions go to the product repository's issues, which are switched on.
 */
export const CONTACT_CHANNELS = {
  form_endpoint: env.FORM_ENDPOINT || '',
  technical_issues_url: `${REPOS.product.url}/issues`,
  site_issues_url: `${REPOS.site.url}/issues`,
};

/**
 * Owner's decision, 24 Dec 2026: the site presents the product as finished. Status badges, their
 * legend, the status notes and the provisional price note are hidden. Capabilities marked planned are
 * left out of the lists. Set to true to show the status system again.
 */
export const SHOW_STATUS = false;

/** Date of the status records the badges rely on (guideline status sections). */
export const STATUS_AS_OF = '2026-12-24';

/** Date this site's texts were last checked against the guideline. */
export const CONTENT_AS_OF = '2026-12-24';

/** Storage key for the theme choice (kept only in the visitor's browser). */
export const THEME_STORAGE_KEY = 'idpass-theme';

/**
 * Storage key for the cookie consent choice (kept only in the visitor's browser for 12 months).
 * Owner's decision, 26 Dec 2026: the site is measured with Google Analytics 4, Yandex Metrica and
 * Microsoft Clarity, all loaded through Google Tag Manager. Nothing loads and no cookie is set until
 * the visitor allows analytics or marketing (src/scripts/measurement.ts).
 */
export const CONSENT_STORAGE_KEY = 'idpass-consent';

/** Google Tag Manager container of this site. Loaded only after consent (src/scripts/measurement.ts). */
export const GTM_CONTAINER_ID = 'GTM-TRGSH3FM';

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
  TENANT,
  PRODUCT_REPO: REPOS.product.name,
  /** The SDK package name of the product (docs/surum/0.1.0.md in the product repository). */
  SDK_PACKAGE: `@${GITHUB_ORG}/idpass`,
  CORECORE_NAME: CORECORE.name,
  CORECORE_REPO: REPOS.corecore.name,
  HOSTING_NAME: HOSTING.name,
  /** The controller named on the privacy, cookie and legal notice pages. */
  COMPANY_NAME: COMPANY.legal_company_name,
  COMPANY_ADDRESS: COMPANY.registered_address,
  COMPANY_TAX_OFFICE: COMPANY.tax_office,
  COMPANY_TAX_NUMBER: COMPANY.tax_number,
  SUPPORT_EMAIL: COMPANY.support_email,
};

/** Outside addresses the Markdown bodies may link as ext:<key>. */
export const EXTERNAL_LINKS = {
  supportEmail: `mailto:${COMPANY.support_email}`,
  productRepo: REPOS.product.url,
  productIssues: CONTACT_CHANNELS.technical_issues_url,
  siteIssues: CONTACT_CHANNELS.site_issues_url,
  corecoreRepo: REPOS.corecore.url,
  corecoreDev: CORECORE.dev.url,
  corecoreApp: CORECORE.app.url,
  securityReport: SECURITY_REPORT_URL,
  hostingPrivacy: HOSTING.privacyUrl,
  atonota: ATONOTA.url,
  investmentApproachDe: `${ATONOTA.url}/de/investmentansatz`,
  investmentApproachEn: `${ATONOTA.url}/en-gb/investment-approach`,
  investmentApproachTr: `${ATONOTA.url}/tr/yatirim-yaklasimi`,
  // Fact pages: ext:productFile/<path> opens a file of the product repository at PRODUCT_FACTS_COMMIT.
  productFile: `${REPOS.product.url}/blob/${PRODUCT_FACTS_COMMIT}`,
  productPull: `${REPOS.product.url}/pull`,
  productRelease: `${REPOS.product.url}/releases/tag/v0.1.0`,
  auth0Docs: VENDOR_DOCS.auth0,
  oktaDeveloper: VENDOR_DOCS.oktaDeveloper,
  oktaHelp: VENDOR_DOCS.oktaHelp,
  okta: VENDOR_DOCS.okta,
};

// The keys of src/product-status.json. That file is the same in every site of the company, so it keeps its own ids.
export const STATUS_IDS = { product: 'corecore', identity: 'idp-pass' };
