// Sticky header (HAREKET.md 3 and 5). Measures the header and writes its height to --header-h, so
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
  const measure = () => {
    const height = header.offsetHeight;
    root.style.setProperty('--header-h', `${height}px`);
    root.classList.toggle('header-tall', height > window.innerHeight * MAX_SHARE);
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
