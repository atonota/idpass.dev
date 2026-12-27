// Sticky header (HAREKET.md 3 and 5). Measures the closed header and writes its height to --header-h, so
// scroll-padding-top keeps focused and linked content clear of it and side columns stick below it.
// When the header would cover too much of the view (large text, a phone held sideways) the page gets
// .header-tall and the header does not stick. A sentinel above the header tells when it is stuck, for
// its shadow. No scroll listeners.
export function setupStickyHeader() {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header || !('ResizeObserver' in window)) return;
  const root = document.documentElement;
  // The header may cover at most this share of the view's height.
  const MAX_SHARE = 0.3;
  const bar = header.querySelector<HTMLElement>('.bar');
  const toggle = header.querySelector<HTMLElement>('.menu-toggle');
  // An open phone menu does not count: it scrolls inside the header. Counting it would take the header
  // out of its sticky place, and the menu would open far above the view. On wide headers the toggle is
  // hidden and may say "expanded" for a moment longer; there the whole header counts.
  const phoneMenuOpen = () => toggle?.getAttribute('aria-expanded') === 'true' && toggle.getClientRects().length > 0;
  const measure = () => {
    const height = bar && phoneMenuOpen() ? bar.offsetHeight : header.offsetHeight;
    root.style.setProperty('--header-h', `${height}px`);
    // While the phone menu is open a sticking header stays where it is: turning the phone may make the
    // bar too high, and letting go then would take the open menu out of view. Closing measures again.
    const tall = height > window.innerHeight * MAX_SHARE;
    root.classList.toggle('header-tall', tall && !(phoneMenuOpen() && !root.classList.contains('header-tall')));
  };
  new ResizeObserver(measure).observe(header);
  window.addEventListener('resize', measure, { passive: true });
  measure();
  if (!('IntersectionObserver' in window)) return;
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;inset-block-start:0;inline-size:1px;block-size:1px;pointer-events:none';
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header.classList.toggle('is-stuck', !e.isIntersecting)).observe(sentinel);
}
