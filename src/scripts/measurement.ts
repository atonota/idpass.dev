// Measurement through Google Tag Manager (owner's decision, 26 Dec 2026). The container loads Google
// Analytics 4, Yandex Metrica and Microsoft Clarity. Nothing loads and no cookie is set until the
// visitor allows analytics or marketing in the consent banner (consent.ts). Then the page sends
// Google's consent signals (Consent Mode v2), first the default and then the visitor's choice, and
// loads the container once. A later change sends the new choice again. Without analytics consent,
// every page also removes the services' first-party cookies and Metrica's local storage entries, so
// leftovers from an earlier consent do not stay. The page is never reloaded.
// The container must fire the three services only with analytics consent (analytics_storage or the
// consent_analytics value of the consent_update event): Metrica and Clarity do not read Consent Mode.
import { GTM_CONTAINER_ID } from '../site.config.mjs';

type Consent = { decided: boolean; analytics: boolean; marketing: boolean };

// The host name is put together here, so it appears only in this bundle and never in a page's HTML.
const LOADER = `https://www.${'googletag'}${'manager'}.com/gtm.js?id=`;
// First-party cookies of the three services: GA4 (_ga, _ga_<id>, _gid), Metrica (_ym_*), Clarity.
const MEASUREMENT_COOKIE = /^(_ga|_ga_.+|_gid|_ym_.+|_clck|_clsk)$/;

const w = window as any;
let loaded = false;

function push(..._args: unknown[]) {
  // Google's tag reads the Arguments object itself, as its own snippet pushes it.
  w.dataLayer.push(arguments);
}

const state = (on: boolean) => (on ? 'granted' : 'denied');

function signal(c: Consent) {
  push('consent', 'update', {
    analytics_storage: state(c.analytics),
    ad_storage: state(c.marketing),
    ad_user_data: state(c.marketing),
    ad_personalization: state(c.marketing),
  });
  w.dataLayer.push({ event: 'consent_update', consent_analytics: c.analytics, consent_marketing: c.marketing });
}

/**
 * Expires the measurement cookies on this host and on every parent domain, where a service may have
 * set them, and removes Metrica's local storage entries (_ym…).
 */
function removeMeasurementData() {
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith('_ym')) localStorage.removeItem(key);
  } catch {
    // Storage can be blocked; there is nothing to remove then.
  }
  const labels = location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < labels.length - 1; i += 1) domains.push(`; domain=.${labels.slice(i).join('.')}`);
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (!MEASUREMENT_COOKIE.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

function apply(c: Consent | undefined) {
  if (!c) return;
  if (c.decided && !c.analytics) removeMeasurementData();
  const allowed = c.analytics || c.marketing;
  if (!loaded) {
    if (!allowed) return;
    loaded = true;
    w.dataLayer = w.dataLayer || [];
    push('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
      wait_for_update: 500,
    });
    signal(c);
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = LOADER + encodeURIComponent(GTM_CONTAINER_ID);
    document.head.append(script);
    return;
  }
  signal(c);
}

export function setupMeasurement() {
  apply(w.consent);
  window.addEventListener('consent:change', (e) => apply((e as CustomEvent<Consent>).detail));
}
