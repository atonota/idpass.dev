// Plays the official logo inside each small logo once (HAREKET.md 7, RENK-IDPASS.md 4): the file's own
// first change ("idpass" turning into "idp pass") at 1.6x speed, about 2.5 seconds, then it rests on the
// brand view. Hovering or focusing the logo link plays the change again. With reduced motion the
// still picture stays. The object replaces the still picture only once its script answers, so the
// logo never flashes empty.
type LogoDemo = { goTo(v: string | number): void; play(): void; pause(): void; setRate(r: number): void; state(): { view: string; busy: boolean; playing: boolean } };

const RATE = 1.6;
const LIMIT = 4800;

export function setupLogoMarks() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-logo-mark]').forEach((host) => {
    const src = host.dataset.src;
    const img = host.querySelector('img');
    if (!src || !img) return;
    const object = document.createElement('object');
    object.type = 'image/svg+xml';
    object.data = src;
    object.tabIndex = -1;
    object.setAttribute('aria-hidden', 'true');
    object.style.position = 'absolute';
    object.style.opacity = '0';
    host.style.position = 'relative';
    host.append(object);
    const demo = () => (object.contentDocument?.defaultView as (Window & { logoDemo?: LogoDemo }) | null)?.logoDemo;
    let timer = 0;
    // Runs to "idp pass" and rests there; it never takes longer than LIMIT. A replay first turns back
    // to "idpass" (the file's start view), then plays the change again.
    const playOnce = (replay: boolean) => {
      const logo = demo();
      if (!logo || timer) return;
      logo.setRate(RATE);
      const started = performance.now();
      let phase = replay ? 'back' : 'forward';
      if (replay) logo.goTo('idpass');
      timer = window.setInterval(() => {
        const s = logo.state();
        const late = performance.now() - started > LIMIT;
        if (phase === 'back' && !s.busy && s.view === 'idpass') {
          phase = 'forward';
          logo.goTo('idp pass');
        } else if ((phase === 'forward' && s.view === 'idp pass' && !s.busy) || late) {
          logo.pause();
          window.clearInterval(timer);
          timer = 0;
        }
      }, 100);
    };
    object.addEventListener('load', () => {
      if (!demo()) return;
      object.style.position = '';
      object.style.opacity = '';
      img.remove();
      playOnce(false);
    });
    const link = host.closest('a');
    link?.addEventListener('mouseenter', () => playOnce(true));
    link?.addEventListener('focus', () => playOnce(true));
  });
}
