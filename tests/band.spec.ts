import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { ROUTES, open, pathOf } from './helpers';

// The closing photo band is a fixed window onto its photo (HAREKET.md 6a): the photo stays still in the
// viewport while the band scrolls over it, and it shows only inside the band.
for (const size of [
  { width: 1366, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`the band photo stays fixed in the view while the band scrolls over it (${size.width})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize(size);
    await open(page, pathOf('page:home', 'tr-TR'));
    const band = page.locator('.band').last();
    const img = band.locator('.band-photo img');
    await band.scrollIntoViewIfNeeded();
    await expect(band).toHaveClass(/is-near/);
    expect(await band.evaluate((el) => getComputedStyle(el).clipPath)).toMatch(/inset\(0/);
    expect(await band.locator('.band-photo').evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
    const read = () => page.evaluate(() => {
      const b = document.querySelectorAll('.band');
      const band = b[b.length - 1];
      return { band: band.getBoundingClientRect().top, img: band.querySelector('.band-photo img')!.getBoundingClientRect().top };
    });
    const a = await read();
    await page.evaluate(() => window.scrollBy(0, -200));
    await page.waitForTimeout(100);
    const b = await read();
    // The band moved with the page, the photo did not.
    expect(Math.abs(b.band - a.band)).toBeGreaterThan(100);
    expect(Math.abs(b.img - a.img)).toBeLessThan(1);
    // The photo fills the viewport, so no edge shows inside the band.
    const box = (await img.boundingBox())!;
    expect(box.y).toBeLessThanOrEqual(0.5);
    expect(box.height).toBeGreaterThanOrEqual(size.height - 1);
  });
}

test('with reduced motion the band photo simply covers the band', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:home', 'de-DE'));
  const band = page.locator('.band').last();
  await band.scrollIntoViewIfNeeded();
  expect(await band.locator('.band-photo').evaluate((el) => getComputedStyle(el).position)).toBe('absolute');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the band photo covers the band and the text is readable', async ({ page }) => {
    await open(page, pathOf('page:home', 'en-GB'));
    const band = page.locator('.band').last();
    expect(await band.locator('.band-photo').evaluate((el) => getComputedStyle(el).position)).toBe('absolute');
    await expect(band.locator('h2')).toBeVisible();
  });
});

// HAREKET.md section 6: many more photo bands. Static checks of the build, one engine is enough.
test.describe('photo bands across the site', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'chromium', 'Static check.'));
  const DIST = join(new URL('..', import.meta.url).pathname, 'dist');
  const html = (path: string) => readFileSync(join(DIST, `${path}.html`), 'utf8');
  // Photos by their source name (built files are name.hash_variant.ext).
  const photosOf = (part: string) => new Set([...part.matchAll(/_astro\/([a-z0-9-]+)\.[A-Za-z0-9_-]+\.(?:jpg|webp|avif)/g)].map((m) => m[1]));
  const NO_BAND = ['page:contact', 'page:thank_you', 'page:site_map'];

  test('every landing, listing and detail page has a band with its own photo and one next step', async () => {
    const layouts = new Set<string>();
    const problems: string[] = [];
    for (const r of ROUTES.filter((x) => !NO_BAND.includes(x.key))) {
      const page = html(r.path);
      const bands = [...page.matchAll(/<section class="band on-ground band--([a-z]+)[^"]*"[\s\S]*?<\/section>/g)];
      if (!bands.length) problems.push(`${r.path}: no band`);
      for (const b of bands) {
        layouts.add(b[1]);
        if ((b[0].match(/class="btn btn-pastel"/g) ?? []).length !== 1) problems.push(`${r.path}: a band needs exactly one next step`);
        if (!/<h2 id="band[a-z-]*-title">/.test(b[0])) problems.push(`${r.path}: a band needs its heading`);
      }
      // No band photo is shown twice on the same page.
      const bandPhotos = bands.map((b) => [...photosOf(b[0])][0]).filter(Boolean);
      const rest = page.replace(/<section class="band on-ground[\s\S]*?<\/section>/g, '');
      const others = photosOf(rest);
      for (const p of bandPhotos) if (others.has(p) || bandPhotos.filter((x) => x === p).length > 1) problems.push(`${r.path}: photo ${p} repeats`);
    }
    expect(problems).toEqual([]);
    expect([...layouts].sort(), 'all four layouts are in use').toEqual(['center', 'left', 'right', 'split']);
  });
});
