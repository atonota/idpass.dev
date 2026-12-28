import { expect, test } from '@playwright/test';
import { ALL_PATHS, ROUTES, SAMPLE_PATHS, VIEWPORTS, headerOverflow, open, overflowingBoxes, overlappingControls, pageOverflow, ready, smallText, standaloneControls, widestElements } from './helpers';

// Mobile first: every page is accepted at 320 CSS px first, then the wider samples in order.
// Chromium checks every page at every width; WebKit checks every page at 320 and 1366.
test.describe('layout at every acceptance width', () => {
  for (const path of ALL_PATHS) {
    test(`"${path}" has no page overflow, no small text, one h1 and no overlapping controls`, async ({ page }, info) => {
      const widths = info.project.name === 'chromium' ? VIEWPORTS : VIEWPORTS.filter((v) => v.name === '320' || v.name === 'desktop');
      for (const vp of widths) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await open(page, path);
        expect(await pageOverflow(page), `horizontal overflow at ${vp.name}: ${await widestElements(page)}`).toBeLessThanOrEqual(0);
        expect(await smallText(page), `text below 14px at ${vp.name}`).toEqual([]);
        await expect(page.locator('h1'), `one h1 at ${vp.name}`).toHaveCount(1);
        expect(await overlappingControls(page), `overlapping controls at ${vp.name}`).toEqual([]);
      }
    });
  }
});

test.describe('German worst case at 320 px', () => {
  for (const route of ROUTES.filter((r) => r.locale === 'de-DE')) {
    test(`"${route.path}" has no box that its content overflows`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, route.path);
      const menu = page.locator('button.menu-toggle');
      if (await menu.isVisible()) await menu.click();
      for (const trigger of await page.locator('.nav-trigger').all()) if (await trigger.isVisible()) await trigger.click();
      expect(await overflowingBoxes(page)).toEqual([]);
    });
  }
});

test.describe('landmarks and order', () => {
  test('every page has its language, landmarks and the skip link first', async ({ page }) => {
    test.skip(test.info().project.name !== 'chromium', 'Markup check, one engine is enough.');
    await page.setViewportSize({ width: 320, height: 568 });
    for (const route of ROUTES) {
      await open(page, route.path);
      await expect(page.locator('html')).toHaveAttribute('lang', route.locale);
      await expect(page.locator('header.site-header')).toHaveCount(1);
      await expect(page.locator('main#main')).toHaveCount(1);
      await expect(page.locator('footer.site-footer')).toHaveCount(1);
      await expect(page.locator('nav#site-menu')).toHaveCount(1);
      const first = await page.evaluate(() => document.querySelector<HTMLElement>('a[href], button, summary, input, textarea, [tabindex="0"]')?.className ?? '');
      expect(first, `first focusable on "${route.path}"`).toContain('skip-link');
    }
  });
});

test.describe('every page at 200 % root text on 320 px', () => {
  // Every published page in every language, in both engines.
  for (const route of ROUTES) {
    test(`"${route.path}" keeps reflow`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, route.path);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      await ready(page);
      expect(await pageOverflow(page), `overflow: ${await widestElements(page)}`).toBeLessThanOrEqual(0);
    });
  }
});

test.describe('enlarged text and short viewports', () => {
  const cases = [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 812, height: 375 },
    { width: 320, height: 480 },
  ];
  for (const path of SAMPLE_PATHS) {
    test(`"${path}" at 200% root font size keeps reflow`, async ({ page }) => {
      for (const vp of cases) {
        await page.setViewportSize(vp);
        await open(page, path);
        // A visitor's browser setting, not the site, enlarges the root size.
        await page.evaluate(() => {
          document.documentElement.style.fontSize = '200%';
        });
        await ready(page);
        expect(await pageOverflow(page), `overflow at ${vp.width}x${vp.height}: ${await widestElements(page)}`).toBeLessThanOrEqual(0);
        expect(await overlappingControls(page), `overlap at ${vp.width}x${vp.height}`).toEqual([]);
        const toggle = page.locator('button.menu-toggle');
        if (await toggle.isVisible()) {
          await toggle.click();
          for (const trigger of await page.locator('.nav-trigger').all()) if (await trigger.isVisible()) await trigger.click();
          expect(await pageOverflow(page), `overflow with menu open at ${vp.width}: ${await widestElements(page)}`).toBeLessThanOrEqual(0);
          expect(await headerOverflow(page), `overflow inside the open menu at ${vp.width}`).toBeLessThanOrEqual(0);
          // The bar stays while the menu scrolls under it (phone-header.spec.ts). Unrolled to its full
          // height nothing is scrolled or cut off, so any overlap left is a real one.
          await page.locator('.site-header').evaluate(async (el) => {
            const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            el.style.maxBlockSize = 'none';
            el.style.overflow = 'visible';
            // The browser may move the page to keep its place, so the page goes to its top after that.
            await frames();
            window.scrollTo(0, 0);
            await frames();
          });
          expect(await pageOverflow(page), `overflow with the menu unrolled at ${vp.width}: ${await widestElements(page)}`).toBeLessThanOrEqual(0);
          expect(await overlappingControls(page), `overlap with menu open at ${vp.width}`).toEqual([]);
        }
      }
    });
  }
});

test('controls are measured only after the page has stopped moving', async ({ page }) => {
  // Larger text moves the blocks that still wait below the view. Read during that move, one group of
  // links can show two different positions and seem to overlap.
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page, SAMPLE_PATHS.find((p) => p.endsWith('/sitemap'))!);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  const measured = await standaloneControls(page);
  await page.waitForTimeout(1000);
  expect(measured).toEqual(await standaloneControls(page));
});

test.describe('German pages without a hyphenation dictionary, at 200 % root text on 320 px', () => {
  // WebKit on Linux has no German hyphenation dictionary. Serving the pages with a language that no
  // browser can hyphenate ("zxx") reproduces that case on every system.
  for (const route of ROUTES.filter((r) => r.locale === 'de-DE')) {
    test(`"${route.path}" keeps reflow without hyphenation`, async ({ page }) => {
      // Only the page itself is rewritten. The logo's live SVG document (an <object>) passes through, and
      // a request still open when the test ends is dropped quietly.
      await page.route('**/*', async (r) => {
        if (r.request().resourceType() !== 'document' || r.request().frame() !== page.mainFrame()) return r.continue().catch(() => undefined);
        try {
          const response = await r.fetch();
          const body = (await response.text()).replace('<html lang="de-DE"', '<html lang="zxx"');
          await r.fulfill({ response, body });
        } catch {
          // The page closed while the request was open.
        }
      });
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, route.path);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      await ready(page);
      expect(await pageOverflow(page), `overflow: ${await widestElements(page)}`).toBeLessThanOrEqual(0);
    });
  }
});
