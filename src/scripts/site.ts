// Small enhancements on top of plain HTML: theme button, menu disclosure, dropdown menus, keyboard
// access to boxes that scroll sideways. Each part works on its own; a missing element just skips
// that part. The forms have their own module (form.ts), loaded only by pages that show one.
import { startLanguageChoice } from 'bulunabilirlik/language';
import { THEME_STORAGE_KEY } from '../site.config.mjs';
import { setupConsent } from './consent';
import { setupMeasurement } from './measurement';
import { setupLogoMarks } from './logo-mark';
import { setupScrim } from './scrim';
import { setupContents, setupReveal } from './reveal';
import { setupStickyHeader } from './header';
import { setupTabs } from './tabs';
import { setupTableLists } from './table-list';

type Theme = 'auto' | 'light' | 'dark';

const root = document.documentElement;
const NEXT: Record<Theme, Theme> = { auto: 'light', light: 'dark', dark: 'auto' };

function currentTheme(): Theme {
  const value = root.getAttribute('data-theme');
  return value === 'light' || value === 'dark' ? value : 'auto';
}

function setupTheme() {
  const button = document.querySelector<HTMLButtonElement>('.theme-toggle');
  const label = button?.querySelector('.theme-label');
  if (!button || !label) return;
  const paint = () => {
    const now = currentTheme();
    button.dataset.state = now;
    const next = NEXT[now];
    label.textContent = button.dataset[`label${next[0].toUpperCase()}${next.slice(1)}` as 'labelLight'] ?? '';
  };
  button.addEventListener('click', () => {
    const next = NEXT[currentTheme()];
    if (next === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', next);
    try {
      if (next === 'auto') localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts for this page only.
    }
    paint();
  });
  paint();
}

const visible = (el: HTMLElement) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed';

function setupMenus() {
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const panel = document.getElementById('site-menu');
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('.nav-trigger'));
  const setSub = (trigger: HTMLButtonElement, open: boolean) => {
    trigger.setAttribute('aria-expanded', String(open));
    const list = document.getElementById(trigger.getAttribute('aria-controls') ?? '');
    if (list) list.dataset.open = String(open);
  };
  const closeSubs = (except?: HTMLButtonElement) => triggers.forEach((t) => t !== except && setSub(t, false));
  const setMenu = (open: boolean) => {
    if (!toggle || !panel) return;
    toggle.setAttribute('aria-expanded', String(open));
    panel.dataset.open = String(open);
    if (!open) closeSubs();
  };
  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') !== 'true';
      closeSubs(trigger);
      setSub(trigger, open);
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openSub = triggers.find((t) => t.getAttribute('aria-expanded') === 'true');
    if (openSub) {
      setSub(openSub, false);
      openSub.focus();
      return;
    }
    if (toggle && panel && toggle.getAttribute('aria-expanded') === 'true' && visible(toggle)) {
      setMenu(false);
      toggle.focus();
    }
  });
  // The open phone menu lies over the page. When focus moves on into the page, the menu closes, so it
  // never hides the focused element.
  document.addEventListener('focusin', (event) => {
    if (!(event.target instanceof Element) || !event.target.closest('main, footer')) return;
    if (!toggle || toggle.getAttribute('aria-expanded') !== 'true' || !visible(toggle)) return;
    setMenu(false);
    event.target.scrollIntoView({ block: 'nearest' });
  });
  // When the header grows wide the toggle disappears, and so does the phone menu's open state. An open
  // sub menu keeps its state and the focus in it.
  if (toggle && panel && 'ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (toggle.getAttribute('aria-expanded') !== 'true' || visible(toggle)) return;
      toggle.setAttribute('aria-expanded', 'false');
      panel.dataset.open = 'false';
    }).observe(toggle);
  }
  // A click outside the navigation closes an open dropdown.
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Node) || !panel || panel.contains(event.target)) return;
    closeSubs();
  });
}

// A box that scrolls sideways needs a Tab stop so keyboard users can scroll it. A box that fits
// does not, so its extra stop is removed. Without script every box keeps its stop.
function setupScrollBoxes() {
  const boxes = document.querySelectorAll<HTMLElement>('[data-scroll-box]');
  if (!boxes.length || !('ResizeObserver' in window)) return;
  const check = (box: HTMLElement) => {
    const overflows = box.scrollWidth > box.clientWidth + 1;
    if (overflows) box.setAttribute('tabindex', '0');
    else if (document.activeElement !== box) box.removeAttribute('tabindex');
  };
  const observer = new ResizeObserver((entries) => entries.forEach((entry) => check(entry.target as HTMLElement)));
  boxes.forEach((box) => {
    check(box);
    observer.observe(box);
  });
}

// Photo bands become a fixed window onto their photo once they come near the view (CSS in global.css).
// Far bands keep a normal photo, so their images still load lazily.
function setupBands() {
  const bands = document.querySelectorAll<HTMLElement>('.band:not(.band--contained)');
  if (!bands.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('is-near', e.isIntersecting)), { rootMargin: '100% 0px' });
  bands.forEach((band) => observer.observe(band));
}

setupStickyHeader();
setupTheme();
setupBands();
setupMenus();
setupScrollBoxes();
setupTableLists();
setupTabs();
setupConsent();
setupMeasurement();
setupLogoMarks();
setupScrim();
setupReveal();
setupContents();
// Last: it tells the cookie banner (setupConsent) when the language question is out of the way.
startLanguageChoice();
