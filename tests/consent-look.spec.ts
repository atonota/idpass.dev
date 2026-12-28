// The cookie banner stands apart from whatever lies behind it, and a decision leaves the page where it is.
import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import { NO_CONSENT } from '../playwright.config';
import { open, pathOf } from './helpers';

test.use({ storageState: NO_CONSENT });

const BANNER = '[data-consent-banner]';
const HOME = pathOf('page:home', 'tr-TR');
const channel = (v: number) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const light = ([r, g, b]: number[]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const contrast = (a: number[], b: number[]) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

async function openBanner(page: Page, path = HOME) {
  await open(page, path);
  await expect(page.locator(BANNER)).toHaveClass(/is-open/);
  await page.waitForTimeout(400);
}

for (const [width, height] of [[320, 640], [640, 320], [768, 1024], [1280, 800]] as const) {
  for (const y of [0, 40, 900]) {
    for (const by of ['pointer', 'keyboard'] as const) {
      test(`${width} x ${height}: a decision by ${by} at ${y} leaves the page where it is`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await openBanner(page);
        const button = page.locator(`${BANNER} [data-consent-action="reject"]`);
        if (by === 'keyboard') {
          await page.keyboard.press('Tab');
          await button.focus();
        }
        await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
        const mark = () => page.locator('main > :first-child').evaluate((e) => [scrollY, Math.round(e.getBoundingClientRect().top)]);
        const before = await mark();
        expect(before[0]).toBe(y);
        if (by === 'keyboard') await page.keyboard.press('Enter');
        else await button.click();
        await expect(page.locator(BANNER)).toBeHidden();
        await page.waitForTimeout(400);
        expect(await mark()).toEqual(before);
      });
    }
  }
}

const SURFACES = {
  dark: '.on-ground',
  light: '.blk:not(.on-ground), .section, .stats',
};

for (const scheme of ['light', 'dark'] as const) {
  for (const [width, height] of [[320, 640], [640, 320], [1280, 800]] as const) {
    test(`${width} x ${height}, ${scheme} theme: a cream banner with a visible edge over light and dark sections`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await openBanner(page);
      const cream = await page.locator(BANNER).evaluate((el) => getComputedStyle(el).backgroundColor.match(/\d+/g)!.map(Number));
      expect(cream, 'the cream of the brand').toEqual([245, 242, 234]);
      for (const [name, selector] of Object.entries(SURFACES)) {
        // The section runs behind the banner's upper edge.
        await page.evaluate((s) => {
          const edge = document.querySelector('[data-consent-banner]')!.getBoundingClientRect().top;
          const all = Array.from(document.querySelectorAll<HTMLElement>('main section')).filter((e) => e.matches(s) && e.offsetHeight > 120);
          const r = all[0].getBoundingClientRect();
          window.scrollTo({ top: scrollY + r.top - edge + r.height / 2, behavior: 'instant' });
        }, selector);
        await page.waitForTimeout(300);
        const box = (await page.locator(BANNER).boundingBox())!;
        const { data, info } = await sharp(await page.screenshot({ scale: 'css' })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
        const at = (x: number, y: number) => [0, 1, 2].map((i) => data[(y * info.width + x) * 3 + i]);
        const top = Math.round(box.y);
        const least = Math.min(...Array.from({ length: 12 }, (_, i) => Math.round(40 + (i * (width - 80)) / 11)).map((x) => contrast(at(x, top - 2), at(x, top + 2))));
        expect(least, `${name} section: step at the banner's edge`).toBeGreaterThanOrEqual(2);
      }
    });
  }

  test(`${scheme} theme: accept and reject have the yellow of the main buttons; edges, text and marks keep their contrast`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await openBanner(page);
    await page.locator('[data-consent-toggle]').click();
    await page.keyboard.press('Tab');
    const look = await page.evaluate(() => {
      const rgb = (c: string) => c.match(/[\d.]+/g)!.slice(0, 3).map(Number);
      const css = (s: string) => getComputedStyle(document.querySelector(s)!);
      const button = (s: string) => {
        const c = css(s);
        return { fill: rgb(c.backgroundColor), text: rgb(c.color), line: rgb(c.borderTopColor), width: ['Top', 'Right', 'Bottom', 'Left'].map((side) => parseFloat((c as any)[`border${side}Width`])), size: c.fontSize, weight: c.fontWeight };
      };
      const probe = document.createElement('i');
      probe.style.color = 'var(--focus-color)';
      document.querySelector('.consent-actions .btn')!.append(probe);
      const focus = rgb(getComputedStyle(probe).color);
      probe.remove();
      const box = css('[data-consent-category]');
      return {
        main: rgb(css('.hero .btn-pastel').backgroundColor),
        accept: button('[data-consent-action="accept"]'),
        reject: button('[data-consent-action="reject"]'),
        settings: button('[data-consent-toggle]'),
        ground: rgb(css('[data-consent-banner]').backgroundColor),
        texts: ['#consent-title', '.consent-text p', '.consent .hit-link', '.consent .small'].map((s) => rgb(css(s).color)),
        choice: { fill: rgb(css('.consent .choice').backgroundColor), text: rgb(css('.consent .choice-text').color), line: rgb(box.borderTopColor), box: rgb(box.backgroundColor) },
        focus,
      };
    });
    expect(look.accept).toEqual(look.reject);
    expect(look.accept.fill).toEqual(look.main);
    for (const text of look.texts) expect(contrast(text, look.ground)).toBeGreaterThanOrEqual(4.5);
    for (const b of [look.accept, look.settings]) {
      expect(contrast(b.text, b.fill)).toBeGreaterThanOrEqual(4.5);
      expect(new Set(b.width).size, 'an even edge, no accent stripe').toBe(1);
      expect(b.width[0]).toBeGreaterThanOrEqual(1);
      expect(contrast(b.line, look.ground)).toBeGreaterThanOrEqual(3);
    }
    expect(contrast(look.focus, look.accept.fill)).toBeGreaterThanOrEqual(3);
    expect(contrast(look.choice.text, look.choice.fill)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(look.choice.line, look.choice.fill)).toBeGreaterThanOrEqual(3);
    expect(contrast(look.choice.line, look.choice.box)).toBeGreaterThanOrEqual(3);
  });
}
