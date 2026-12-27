// One shared scrim behind every open overlay (HAREKET.md section 8): header dropdowns, the mobile menu,
// the topic dropdown and the consent settings. It watches the controls' aria-expanded state, so every
// overlay keeps its own open and close logic. The scrim sits just under the open overlay; a click on it
// closes the overlay. It never traps focus and never blocks scrolling.
type Overlay = { control: HTMLElement; layer: () => HTMLElement | null; close: () => void; z: number };

export function setupScrim() {
  const scrim = document.querySelector<HTMLElement>('[data-scrim]');
  if (!scrim) return;
  const overlays: Overlay[] = [];
  const add = (control: HTMLElement | null, layer: () => HTMLElement | null, close: () => void, z: number) => {
    if (control) overlays.push({ control, layer, close, z });
  };
  const visible = (el: HTMLElement) => el.getClientRects().length > 0;

  const header = document.querySelector<HTMLElement>('.site-header');
  const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  add(menuToggle, () => header, () => menuToggle?.click(), 10);
  document.querySelectorAll<HTMLButtonElement>('.nav-trigger').forEach((t) => add(t, () => header, () => t.click(), 10));
  const consentToggle = document.querySelector<HTMLButtonElement>('[data-consent-toggle]');
  add(consentToggle, () => document.querySelector<HTMLElement>('[data-consent-banner]'), () => consentToggle?.click(), 60);

  // The topic dropdowns come from the form module, which may run later, so they are looked up when asked.
  const combos = (): Overlay[] =>
    Array.from(document.querySelectorAll<HTMLElement>('[role="combobox"]'), (c) => ({
      control: c,
      layer: () => c.closest<HTMLElement>('.combo'),
      close: () => c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })),
      z: 30,
    }));

  const open = () => [...overlays, ...combos()].filter((o) => o.control.getAttribute('aria-expanded') === 'true' && visible(o.control) && !o.control.closest('[hidden]'));
  const sync = () => {
    const active = open();
    document.querySelectorAll('.scrim-raised').forEach((el) => el.classList.remove('scrim-raised'));
    if (!active.length) {
      scrim.classList.remove('is-on');
      return;
    }
    const top = Math.max(...active.map((o) => o.z));
    scrim.style.zIndex = String(top - 1);
    active.forEach((o) => o.layer()?.classList.add('scrim-raised'));
    scrim.classList.add('is-on');
  };
  // An overlay opens or closes when its control changes aria-expanded, and it also closes when its layer
  // is hidden around a control that stays "expanded" (the consent banner hides after a choice).
  const observer = new MutationObserver(sync);
  observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['aria-expanded', 'hidden'] });
  // The menu toggle is hidden on wide screens, where an "open" state means nothing.
  window.addEventListener('resize', sync, { passive: true });
  scrim.addEventListener('click', () => open().forEach((o) => o.close()));
  sync();
}
