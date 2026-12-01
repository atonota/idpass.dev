// Reveal on entering the view and the current-section mark of the in-page contents. Blocks below the
// first view rise and fade in once (CSS in motion.css); blocks already in view show at once, so
// nothing flashes. Without IntersectionObserver, or with a reduced-motion wish, nothing is hidden.
const TARGETS = '.blk, .listing .card, .listing-group > h2, .timeline-list > li, .stats, .sitemap-group, .tl-card, .split, .quote';

export function setupReveal() {
  const root = document.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.closest('[data-reveal]'));
  const fold = window.innerHeight;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of els) {
    el.dataset.reveal = '';
    // Siblings in one grid enter one after another.
    const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(TARGETS)) : [];
    el.style.setProperty('--reveal-i', String(Math.min(siblings.indexOf(el), 4)));
    if (el.getBoundingClientRect().top < fold) el.classList.add('is-in');
    else observer.observe(el);
  }
  root.classList.add('reveal');
}

// Marks the contents link of the section being read (aria-current="location").
export function setupContents() {
  const nav = document.querySelector<HTMLElement>('[data-contents]');
  if (!nav || !('IntersectionObserver' in window)) return;
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const targets = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  const visible = new Set<HTMLElement>();
  const mark = () => {
    const current = targets.find((t) => visible.has(t)) ?? null;
    links.forEach((a) => {
      if (current && a.hash.slice(1) === current.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement));
      mark();
    },
    { rootMargin: '0px 0px -60% 0px' },
  );
  targets.forEach((t) => observer.observe(t));
}
