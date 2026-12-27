// Small enhancements on top of plain HTML: theme button, menu disclosure, dropdown menus, keyboard
// access to boxes that scroll sideways, and form checks. Each part works on its own; a missing
// element just skips that part.
import { startLanguageChoice } from 'bulunabilirlik/language';
import { THEME_STORAGE_KEY } from '../site.config.mjs';
import { setupComboboxes } from './combobox';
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

const fill = (text: string, vars: Record<string, string>) => text.replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all);

function setupForms() {
  for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
    form.noValidate = true;
    const data = form.dataset;
    const summary = form.querySelector<HTMLElement>('.error-summary');
    const summaryList = summary?.querySelector('ul');

    // Fields that belong to one contact intent show only for that intent.
    const syncIntent = () => {
      const chosen = form.querySelector<HTMLInputElement>('input[name="intent"]:checked')?.value;
      form.querySelectorAll<HTMLElement>('[data-intent]').forEach((el) => {
        el.hidden = el.dataset.intent !== chosen;
      });
      paintContext();
    };

    // The page the visitor came from passes its intent and record id in the address.
    const params = new URLSearchParams(location.search);
    const topics: Record<string, string> = JSON.parse(data.topics || '{}');
    const intents: Record<string, string> = JSON.parse(data.intents || '{}');
    const intent = params.get('intent');
    if (intent && intents[intent]) {
      const radio = form.querySelector<HTMLInputElement>(`input[name="intent"][value="${intent}"]`);
      if (radio) radio.checked = true;
    }
    let topic = '';
    form.querySelectorAll<HTMLInputElement>('[data-context-field]').forEach((input) => {
      const type = input.dataset.contextField ?? '';
      const value = params.get(`${type}_id`) ?? '';
      if (value && topics[`${type}:${value}`]) {
        input.value = value;
        topic = topics[`${type}:${value}`];
      }
    });
    function paintContext() {
      const box = form.querySelector<HTMLElement>('[data-context]');
      if (!box) return;
      const chosen = form.querySelector<HTMLInputElement>('input[name="intent"]:checked')?.value;
      const parts: string[] = [];
      if (chosen && intents[chosen]) parts.push(fill(data.contextIntent ?? '', { intent: intents[chosen] }));
      if (topic) parts.push(fill(data.contextTopic ?? '', { topic }));
      box.textContent = parts.join(' ');
      box.hidden = parts.length === 0;
    }
    form.querySelectorAll<HTMLInputElement>('input[name="intent"]').forEach((r) => r.addEventListener('change', syncIntent));
    syncIntent();

    const setError = (field: HTMLElement, message: string) => {
      const errorId = field.getAttribute('aria-describedby')?.split(' ').find((id) => id.endsWith('-error'));
      const box = errorId ? document.getElementById(errorId) : null;
      if (box) box.textContent = message;
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const errors: Array<{ target: HTMLElement; message: string }> = [];
      for (const group of form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-required]')) {
        const checked = group.querySelector('input:checked');
        const message = checked ? '' : fill(data.errorChoice ?? '', { field: group.dataset.label ?? '' });
        setError(group, message);
        // A radio group shown as a combobox takes the focus and the invalid state there.
        const combo = group.querySelector<HTMLElement>('[role="combobox"]');
        combo?.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (message) errors.push({ target: combo ?? (group.querySelector('input') as HTMLElement), message });
      }
      for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[data-label], textarea[data-label]')) {
        if (field.closest<HTMLElement>('[data-intent]')?.hidden) continue;
        const value = field.value.trim();
        let message = '';
        if (field.required && !value) message = fill(data.errorRequired ?? '', { field: field.dataset.label ?? '' });
        else if (value && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = data.errorEmail ?? '';
        setError(field, message);
        if (message) errors.push({ target: field, message });
      }
      const consent = form.querySelector<HTMLInputElement>('[data-consent]');
      if (consent) {
        const message = consent.checked ? '' : data.errorConsent ?? '';
        setError(consent, message);
        if (message) errors.push({ target: consent, message });
      }
      if (errors.length && summary && summaryList) {
        summaryList.replaceChildren(
          ...errors.map(({ target, message }) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${target.id}`;
            a.textContent = message;
            a.addEventListener('click', (e) => {
              e.preventDefault();
              target.focus();
            });
            li.append(a);
            return li;
          }),
        );
        summary.hidden = false;
        summary.focus();
        return;
      }
      if (summary) summary.hidden = true;
      form.submit();
    });
  }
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
setupForms();
setupComboboxes();
setupTabs();
setupConsent();
setupMeasurement();
setupLogoMarks();
setupScrim();
setupReveal();
setupContents();
// Last: it tells the cookie banner (setupConsent) when the language question is out of the way.
startLanguageChoice();
