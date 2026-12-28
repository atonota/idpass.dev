// Cookie consent. The choice lives in local storage for 12 months; until then the banner stays away.
// The current choice is exposed as window.consent and announced with a "consent:change" event on
// window. measurement.ts listens for it and loads Google Tag Manager only after consent.
import { SETTLED_EVENT, WAIT_ATTRIBUTE } from 'bulunabilirlik/language';
import { CONSENT_STORAGE_KEY } from '../site.config.mjs';
import fitUrl from './consent-fit.js?url&no-inline';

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
  let back: HTMLElement | null = null;
  // Every opening and closing takes a new number. A late frame or timer of an earlier one sees another
  // number and does nothing, so it cannot hide a reopened banner or show a closed one.
  let turn = 0;
  // True from the opening until a decision. A press on the banner that is already closing does nothing.
  let shown = false;
  let titleWaits = false;
  const headerHeight = () => document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
  // The page stays where it is when the focus goes back. Left to itself the browser scrolls the focused
  // element into the part of the view above the banner (scroll-padding), and that part can be tiny or gone.
  // Only a footer link that is out of view is brought back, to the middle: clear of the header.
  const focusBack = () => {
    if (!back) return;
    back.focus({ preventScroll: true });
    if (back.id === 'main') return;
    const { top, bottom } = back.getBoundingClientRect();
    if (top < headerHeight() || bottom > innerHeight) scrollTo({ top: scrollY + (top + bottom - innerHeight) / 2, behavior: 'instant' });
  };
  // At the end of the page the main content and its focus bar are above the view or behind the header. A
  // keyboard user then goes to the footer link that reopens the banner.
  const restingPlace = () => {
    const main = document.getElementById('main');
    const gone = root.hasAttribute('data-kbd') && !!main && main.getBoundingClientRect().bottom < headerHeight() + 8;
    return (gone && document.querySelector<HTMLElement>('footer [data-consent-open]')) || main;
  };
  // The title can take the focus only once the banner is visible.
  const focusTitle = () => {
    if (!titleWaits || !banner.classList.contains('is-open')) return;
    titleWaits = false;
    banner.querySelector<HTMLElement>('#consent-title')?.focus();
  };

  // The skip link works while the banner still waits to open: the title then takes the focus.
  skip?.addEventListener('click', () => {
    titleWaits = true;
    focusTitle();
  });

  const open = (focus: boolean) => {
    titleWaits = focus;
    // An open banner keeps the settings the visitor has not saved yet; only the focus moves there.
    if (shown) return focusTitle();
    shown = true;
    const current = ++turn;
    const c = read();
    boxes.forEach((b) => (b.checked = !!c?.[b.dataset.consentCategory as 'analytics' | 'marketing']));
    banner.hidden = false;
    if (skip) skip.hidden = false;
    // Sizes the banner and the room it needs on the page. It runs once and then follows the banner itself.
    // The banner waits for it for at most a second, so it opens in its final size. Without it the banner
    // scrolls as one piece.
    const sized = Promise.race([import(/* @vite-ignore */ fitUrl).catch(() => {}), new Promise((r) => setTimeout(r, 1000))]);
    // The next frame starts the slide-in from the bottom. The banner is visible from that moment, so
    // focus can move into it then.
    sized.then(() => requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (current !== turn) return;
        banner.classList.add('is-open');
        focusTitle();
      }),
    ));
  };
  const close = () => {
    shown = false;
    const current = ++turn;
    const hadFocus = banner.contains(document.activeElement);
    back = opener ?? restingPlace();
    banner.classList.remove('is-open');
    const done = () => {
      if (current !== turn) return;
      banner.hidden = true;
      if (skip) skip.hidden = true;
    };
    // A timer, not "transitionend": that event also comes from the slide-in and from the buttons inside,
    // and it never comes when the banner closes before its slide-in has started.
    const slide = Math.max(...getComputedStyle(banner).transitionDuration.split(',').map(parseFloat)) * 1000;
    if (slide > 0) setTimeout(done, slide + 20);
    else done();
    // Safari does not focus a clicked button, so a banner opened from the footer link always returns there.
    if (hadFocus || opener) focusBack();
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

  // The closing banner takes no focus: neither a second press nor the Tab key may move it away from
  // where it returned to, because it would vanish together with the banner.
  banner.addEventListener('focusin', () => {
    if (!shown) focusBack();
  });
  banner.addEventListener('mousedown', (e) => {
    if (!shown) e.preventDefault();
  });

  banner.addEventListener('click', (e) => {
    // This also stops the policy link, which slides down to where the buttons were.
    if (!shown) return e.preventDefault();
    const button = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!button) return;
    if (button === toggle && panel) {
      const show = panel.hidden;
      panel.hidden = !show;
      toggle.setAttribute('aria-expanded', String(show));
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

  document.querySelectorAll<HTMLAnchorElement>('[data-consent-open]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      opener = link;
      open(true);
    });
    // Enter held down on a decision goes on repeating here, where the focus returned to. That is still
    // the same press, so it must not open the banner again.
    link.addEventListener('keydown', (e) => {
      if (e.repeat && e.key === 'Enter') e.preventDefault();
    });
  });

  // The language window comes first (LanguageDialog.astro): the banner's own opening waits for it.
  // A decision made in another tab meanwhile counts on this page too.
  const ask = () => {
    const choice = read();
    if (!choice) open(false);
    else if (!(window as any).consent.decided) publish(choice);
  };
  if (root.hasAttribute(WAIT_ATTRIBUTE)) document.addEventListener(SETTLED_EVENT, ask, { once: true });
  else ask();
}
