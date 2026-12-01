// Reveal on entering the view and the current-section mark of the in-page contents. Blocks below the
// first view rise and fade in once (CSS in motion.css); blocks already in view show at once, so
// nothing flashes. Without IntersectionObserver, or with a reduced-motion wish, nothing is hidden.
const TARGETS = '.blk, .listing .card, .listing-group > h2, .timeline-list > li, .stats, .sitemap-group, .tl-card, .split, .quote';

export function setupReveal() {
  const root = document.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.closest('[data-reveal]'));
  const fold = window.innerHeight;
  const waiting = new Set<HTMLElement>();
  const show = (el: HTMLElement) => {
    el.classList.add('is-in');
    waiting.delete(el);
    observer.unobserve(el);
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(entry.target as HTMLElement);
      // A jump (an in-page link, the End key) can pass blocks without them ever crossing the view.
      // Every block above the view's lower edge shows as well, so nothing stays hidden behind the reader.
      const edge = window.innerHeight;
      for (const el of [...waiting]) if (el.getBoundingClientRect().top < edge) show(el);
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of els) {
    el.dataset.reveal = '';
    // Siblings in one grid enter one after another.
    const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(TARGETS)) : [];
    el.style.setProperty('--reveal-i', String(Math.min(siblings.indexOf(el), 4)));
    if (el.getBoundingClientRect().top < fold) el.classList.add('is-in');
    else {
      waiting.add(el);
      observer.observe(el);
    }
  }
  root.classList.add('reveal');
}

// Marks the contents link of the section being read (aria-current="location").
export function setupContents() {
  const nav = document.querySelector<HTMLElement>('[data-contents]');
  if (!nav || !('IntersectionObserver' in window)) return;
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  const targets = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
  // The section being read is the last one whose heading has passed the upper 40 % of the view.
  const mark = () => {
    const line = window.innerHeight * 0.4;
    const current = [...targets].reverse().find((t) => t.getBoundingClientRect().top < line) ?? null;
    links.forEach((a) => {
      if (current && a.hash.slice(1) === current.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  // The watched area reaches far above the view and ends at the 40 % line, so a heading reports a change
  // whenever it crosses that line, also after a jump.
  const observer = new IntersectionObserver(() => mark(), { rootMargin: '100000px 0px -60% 0px' });
  targets.forEach((t) => observer.observe(t));
}
