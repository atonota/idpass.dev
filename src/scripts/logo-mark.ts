// Plays the official logo inside each small logo (HAREKET.md section 7, RENK-IDPASS.md section 4).
// The file is opened as a live document and driven only through its own handle (window.logoDemo):
// its keyframes, colours and curve stay the file's own. Nothing in the file is changed.
//
// One play is the last change of the file's view cycle, "id" growing into "idp pass" (the added "p"
// appears, "d" and "p" turn together, "pass" slides in). The file moves its colours one step on every
// change, so before a play the hidden copy is stepped, without motion, through the five changes that
// lead to "id". After the sixth, visible change the colours are back where the cycle started: the
// logo rests in the colours of its still picture. A play lasts about 3 seconds (RATE) and is cut off
// at LIMIT, so it always ends within 5 seconds. Hover and focus play it again. With reduced motion
// nothing runs and the still picture stays.
type LogoState = { view: string; busy: boolean; fills: string[] };
type LogoDemo = {
  states: string[];
  goTo(view: string | number): void;
  pause(): void;
  setRate(rate: number): void;
  advance(ms: number): void;
  state(): LogoState;
};

const HERO = 'idp pass';
// Views of the official order (LOGO_CONFIG.states) that lead to "id": from the start view and from
// the resting brand view. Each list has five changes, so the visible sixth one closes the colour cycle.
const LEAD_FROM_START = ['idp pass', 'idp', 'pass', 'id pass', 'id'];
const LEAD_FROM_REST = ['idpass', 'idp', 'pass', 'id pass', 'id'];
const RATE = 1.4;
const LIMIT = 4800;
const READY_WAIT = 4000;

function demoOf(object: HTMLObjectElement) {
  return (object.contentDocument?.defaultView as (Window & { logoDemo?: LogoDemo }) | null)?.logoDemo;
}

// Runs one change to its end on the logo's own clock, with nothing on screen.
function jump(logo: LogoDemo, view: string) {
  logo.goTo(logo.states.lastIndexOf(view));
  for (let guard = 0; logo.state().busy && guard < 1000; guard++) logo.advance(16);
}

function setup(host: HTMLElement) {
  const src = host.dataset.src;
  if (!src) return;
  const trigger = host.closest<HTMLElement>('a') ?? host;
  let object: HTMLObjectElement | null = null;
  let timer = 0;
  let plays = 0;

  const fadeMs = () => {
    const value = object ? getComputedStyle(object).transitionDuration.split(',')[0].trim() : '0s';
    return value.endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000;
  };

  const play = (fromRest: boolean) => {
    const logo = object && demoOf(object);
    if (!logo || timer) return;
    logo.pause();
    logo.setRate(0);
    for (const view of fromRest ? LEAD_FROM_REST : LEAD_FROM_START) jump(logo, view);
    host.dataset.state = 'playing';
    host.dataset.plays = String(++plays);
    logo.setRate(RATE);
    logo.goTo(logo.states.lastIndexOf(HERO));
    const started = performance.now();
    timer = window.setInterval(() => {
      const s = logo.state();
      const late = performance.now() - started > LIMIT;
      if ((!s.busy && s.view === HERO) || late) {
        if (late) jump(logo, HERO);
        logo.setRate(0);
        window.clearInterval(timer);
        timer = 0;
        host.dataset.state = 'rest';
      }
    }, 100);
  };

  // A replay first lets the resting logo fade out, then the hidden copy steps to "id" and plays.
  const replay = () => {
    if (!object || timer || host.dataset.state !== 'rest') return;
    host.dataset.state = 'fading';
    timer = window.setTimeout(() => {
      timer = 0;
      play(true);
    }, fadeMs());
  };

  const start = () => {
    if (object) return;
    host.dataset.state = 'loading';
    object = document.createElement('object');
    object.type = 'image/svg+xml';
    object.data = src;
    object.tabIndex = -1;
    object.setAttribute('aria-hidden', 'true');
    const giveUp = window.setTimeout(() => {
      if (host.dataset.state === 'loading' && !(object && demoOf(object))) host.dataset.state = 'still';
    }, READY_WAIT);
    object.addEventListener('load', () => {
      window.clearTimeout(giveUp);
      if (!object || !demoOf(object)) {
        host.dataset.state = 'still';
        return;
      }
      play(false);
    });
    host.append(object);
  };

  trigger.addEventListener('mouseenter', replay);
  trigger.addEventListener('focus', replay);

  // The header logo is in view at once; the footer logo starts when it scrolls into view.
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        watch.disconnect();
        start();
      }
    });
    watch.observe(host);
  } else {
    start();
  }
}

export function setupLogoMarks() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-logo-mark]').forEach(setup);
}
