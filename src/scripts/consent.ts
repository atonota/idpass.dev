// Cookie consent. The choice lives in local storage for 12 months; until then the banner stays away.
// No tracker is loaded in any state. The current choice is exposed as window.consent and announced
// with a "consent:change" event on window, so a future, consented service can listen for it.
import { CONSENT_STORAGE_KEY } from '../site.config.mjs';

type Choice = { v: 1; date: string; analytics: boolean; marketing: boolean };
type State = { decided: boolean; necessary: true; analytics: boolean; marketing: boolean; date: string | null };

const YEAR = 365 * 24 * 60 * 60 * 1000;

function read(): Choice | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Choice;
    if (c?.v !== 1 || Date.now() - Date.parse(c.date) > YEAR) return null;
    return c;
  } catch {
    return null;
  }
}

function publish(c: Choice | null) {
  const state: State = { decided: !!c, necessary: true, analytics: !!c?.analytics, marketing: !!c?.marketing, date: c?.date ?? null };
  (window as any).consent = state;
  window.dispatchEvent(new CustomEvent('consent:change', { detail: state }));
}

export function setupConsent() {
  const banner = document.querySelector<HTMLElement>('[data-consent-banner]');
  publish(read());
  if (!banner) return;
  const panel = banner.querySelector<HTMLElement>('[data-consent-panel]');
  const toggle = banner.querySelector<HTMLButtonElement>('[data-consent-toggle]');
  const boxes = Array.from(banner.querySelectorAll<HTMLInputElement>('[data-consent-category]'));
  const status = document.querySelector<HTMLElement>('[data-consent-status]');
  const root = document.documentElement;
  const skip = document.querySelector<HTMLElement>('[data-consent-skip]');
  let opener: HTMLElement | null = null;

  // Keeps the page's last lines and any focused control clear of the banner.
  const reserve = () => {
    const h = banner.hidden ? 0 : banner.offsetHeight;
    document.body.style.paddingBlockEnd = h ? `${h}px` : '';
    root.style.scrollPaddingBlockEnd = h ? `${h}px` : '';
  };
  const observer = 'ResizeObserver' in window ? new ResizeObserver(reserve) : null;

  const open = (focus: boolean) => {
    const c = read();
    boxes.forEach((b) => (b.checked = !!c?.[b.dataset.consentCategory as 'analytics' | 'marketing']));
    banner.hidden = false;
    if (skip) skip.hidden = false;
    observer?.observe(banner);
    // The next frame starts the slide-in from the bottom. The banner is visible from that moment, so
    // focus can move into it then.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        banner.classList.add('is-open');
        if (focus) banner.querySelector<HTMLElement>('#consent-title')?.focus();
      }),
    );
    reserve();
  };
  const close = () => {
    const hadFocus = banner.contains(document.activeElement);
    banner.classList.remove('is-open');
    const done = () => {
      banner.hidden = true;
      if (skip) skip.hidden = true;
      observer?.unobserve(banner);
      reserve();
    };
    if (getComputedStyle(banner).transitionDuration.split(',').every((d) => parseFloat(d) === 0)) done();
    else banner.addEventListener('transitionend', done, { once: true });
    // Safari does not focus a clicked button, so a banner opened from the footer link always returns there.
    if (hadFocus || opener) (opener ?? document.getElementById('main'))?.focus();
    opener = null;
  };
  const save = (analytics: boolean, marketing: boolean) => {
    const c: Choice = { v: 1, date: new Date().toISOString(), analytics, marketing };
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(c));
    } catch {
      // Storage can be blocked; the choice then lasts for this page only.
    }
    publish(c);
    if (status) status.textContent = status.dataset.saved ?? '';
    close();
  };

  banner.addEventListener('click', (e) => {
    const button = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!button) return;
    if (button === toggle && panel) {
      const show = panel.hidden;
      panel.hidden = !show;
      toggle.setAttribute('aria-expanded', String(show));
      reserve();
      return;
    }
    const action = button.dataset.consentAction;
    if (action === 'accept') save(true, true);
    if (action === 'reject') save(false, false);
    if (action === 'save') {
      const pick = (name: string) => !!boxes.find((b) => b.dataset.consentCategory === name)?.checked;
      save(pick('analytics'), pick('marketing'));
    }
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-consent-open]').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      opener = link;
      open(true);
    }),
  );

  if (!read()) open(false);
}
