import { expect, test, type Page } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { headerOverflow, msg, open, pageOverflow, pathOf, tabKey } from './helpers';

// Phones: logo, theme button and menu button share one row, and the primary action lives in the menu.
// From 40rem on the action stands in that row, too. The action is in the page twice, but never shown twice.
const ACTION = '.site-header a[href*="intent=sales"]';
const shown = (page: Page) => page.locator(ACTION).filter({ visible: true });
const boxes = (page: Page) =>
  page.evaluate(() =>
    ['.wordmark', '.theme-toggle', '.menu-toggle'].map((s) => {
      const r = document.querySelector(`.site-header ${s}`)!.getBoundingClientRect();
      return { s, x: r.x, right: r.right, middle: r.y + r.height / 2 };
    }),
  );

for (const l of LOCALES) {
  for (const width of [320, 360, 375, 390]) {
    test(`${l.code} at ${width}: one row, no higher than 80 px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 640 });
      await open(page, pathOf('page:contact', l.code));
      const row = await boxes(page);
      for (const b of row) expect(Math.abs(b.middle - row[0].middle), b.s).toBeLessThanOrEqual(1);
      expect(row[2].right).toBeLessThanOrEqual(width - 16 + 0.5);
      expect(await page.locator('.site-header').evaluate((el) => (el as HTMLElement).offsetHeight)).toBeLessThanOrEqual(80);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    });
  }
}

test('touch: the larger 48 px buttons still share one row at 320 px @touch', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, pathOf('page:home', 'de-DE'));
  const row = await boxes(page);
  for (const b of row) expect(Math.abs(b.middle - row[0].middle), b.s).toBeLessThanOrEqual(1);
  await page.locator('.menu-toggle').tap();
  await expect(shown(page)).toHaveCount(1);
});

test('the primary action opens with the phone menu, comes first by keyboard and is never shown twice', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const l of LOCALES) {
    await open(page, pathOf('page:home', l.code));
    await expect(shown(page)).toHaveCount(0);
    const toggle = page.locator('.menu-toggle');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(shown(page)).toHaveCount(1);
    await expect(shown(page)).toHaveText(msg(l.code, 'nav.primaryAction'));
    await expect(shown(page)).toBeInViewport({ ratio: 1 });
    await page.keyboard.press(tabKey(browserName));
    await expect(shown(page)).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(shown(page)).toHaveCount(0);
  }
});

test('the wide header keeps the action beside the theme button, once', async ({ page }) => {
  for (const width of [768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, pathOf('page:home', 'de-DE'));
    await expect(shown(page)).toHaveCount(1);
    await expect(page.locator('.bar .primary-action')).toBeVisible();
  }
  // Turning the window narrow moves it into the menu.
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(shown(page)).toHaveCount(0);
  await page.locator('.menu-toggle').click();
  await expect(shown(page)).toHaveCount(1);
});

for (const size of [
  { name: '320 px and 200 % text', width: 320, height: 640, root: '200%' },
  { name: 'a phone held sideways', width: 640, height: 320, root: '100%' },
  { name: 'a phone held sideways with 200 % text', width: 640, height: 320, root: '200%' },
]) {
  test(`${size.name}: the menu and its last link stay in reach`, async ({ page }) => {
    await page.setViewportSize(size);
    for (const l of LOCALES) {
      await open(page, pathOf('page:home', l.code));
      await page.evaluate((root) => { document.documentElement.style.fontSize = root; }, size.root);
      const toggle = page.locator('.menu-toggle');
      await toggle.click();
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
      expect(await headerOverflow(page), 'inside the open menu').toBeLessThanOrEqual(0);
      await shown(page).scrollIntoViewIfNeeded();
      await expect(shown(page)).toBeInViewport();
      await page.locator('.nav-trigger').last().click();
      expect(await headerOverflow(page), 'inside the open menu').toBeLessThanOrEqual(0);
      const last = page.locator('#site-menu a').last();
      await last.scrollIntoViewIfNeeded();
      await expect(last).toBeInViewport();
    }
  });
}

/** One row, in reach and not too high; the action shows once, in the bar from 40rem on. */
async function checkBar(page: Page, width: number) {
  const inBar = width >= 640;
  const row = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.bar a, .bar button')).map((el) => el.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => ({ middle: r.y + r.height / 2, right: r.right })),
  );
  expect(row).toHaveLength(inBar ? 4 : 3);
  for (const b of row) {
    expect(Math.abs(b.middle - row[0].middle)).toBeLessThanOrEqual(1);
    expect(b.right).toBeLessThanOrEqual(width);
  }
  expect(await page.locator('.site-header').evaluate((el) => (el as HTMLElement).offsetHeight)).toBeLessThanOrEqual(80);
  await expect(shown(page)).toHaveCount(inBar ? 1 : 0);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
}

for (const tag of ['', ' @touch']) {
  test(`tablets: from 40rem on the action stands in the one row of the bar, never twice${tag}`, async ({ page }) => {
    for (const l of LOCALES) {
      await open(page, pathOf('page:home', l.code));
      for (const width of [639, 640, 641, 768]) {
        await page.setViewportSize({ width, height: 1024 });
        await checkBar(page, width);
        const toggle = page.locator('.menu-toggle');
        await toggle.click();
        await expect(shown(page)).toHaveCount(1);
        await expect(page.locator('.menu-action')).toBeVisible({ visible: width < 640 });
        await toggle.click();
      }
    }
  });
}

test('tablets with 200 % text: the action shows once and nothing leaves the page', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  for (const l of LOCALES) {
    await open(page, pathOf('page:home', l.code));
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    await page.locator('.menu-toggle').click();
    await expect(shown(page)).toHaveCount(1);
    await expect(shown(page)).toBeInViewport({ ratio: 1 });
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    expect(await headerOverflow(page), 'inside the open menu').toBeLessThanOrEqual(0);
  }
});

test.describe('menu opened far down the page', () => {
  const headerState = (page: Page) =>
    page.evaluate(() => {
      const el = document.querySelector<HTMLElement>('.site-header')!;
      const r = el.getBoundingClientRect();
      const root = document.documentElement;
      const tuck = document.createElement('div');
      tuck.style.cssText = 'position:absolute;block-size:var(--header-tuck)';
      document.body.append(tuck);
      const size = tuck.offsetHeight;
      tuck.remove();
      return { top: r.top, bottom: r.bottom, tuck: size, tall: root.classList.contains('header-tall'), variable: parseFloat(root.style.getPropertyValue('--header-h')), scrollY: window.scrollY };
    });
  // Playwright scrolls before a click, which would hide the fault: press the point itself.
  const press = async (page: Page, selector: string, height: number) => {
    const box = (await page.locator(selector).boundingBox())!;
    expect(box.y, 'the button is in view before the click').toBeGreaterThanOrEqual(0);
    expect(box.y + box.height).toBeLessThanOrEqual(height);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };

  for (const size of [{ width: 320, height: 640 }, { width: 390, height: 844 }, { width: 640, height: 320 }]) {
    test(`${size.width}x${size.height}: it opens in view and closing returns to the same place`, async ({ page }) => {
      await page.setViewportSize(size);
      await open(page, pathOf('product:idp-pass', 'de-DE'));
      const closed = (await headerState(page)).variable;
      await page.evaluate(() => window.scrollTo(0, 1200));
      await expect.poll(async () => (await headerState(page)).scrollY).toBe(1200);
      await press(page, '.menu-toggle', size.height);
      await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
      await page.waitForTimeout(300);
      const state = await headerState(page);
      expect(state.top).toBeGreaterThanOrEqual(-state.tuck - 0.5);
      expect(state.top).toBeLessThanOrEqual(0);
      expect(state.bottom).toBeLessThanOrEqual(size.height + 0.5);
      expect(state.tall).toBe(false);
      expect(state.variable, 'the height other things keep clear of').toBe(closed);
      await expect(page.locator('.menu-toggle')).toBeInViewport({ ratio: 0.99 });
      await expect(shown(page)).toHaveCount(1);
      await expect(shown(page)).toBeInViewport({ ratio: 1 });

      // Every link is in reach: the menu scrolls inside the header, the page behind it stays.
      await page.locator('.nav-trigger').last().evaluate((el) => (el as HTMLElement).click());
      const last = page.locator('#site-menu a').last();
      await page.mouse.move(size.width / 2, size.height / 2);
      await page.mouse.wheel(0, 2000);
      await expect(last).toBeInViewport({ ratio: 1 });
      const scrolled = await headerState(page);
      expect(scrolled.top).toBeGreaterThanOrEqual(-scrolled.tuck - 0.5);
      expect(scrolled.top).toBeLessThanOrEqual(0);
      await page.mouse.wheel(0, -2000);
      await expect.poll(() => page.locator('.site-header').evaluate((el) => el.scrollTop)).toBe(0);
      await press(page, '.menu-toggle', size.height);
      await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
      await expect.poll(async () => Math.abs((await headerState(page)).scrollY - 1200)).toBeLessThanOrEqual(1);
    });
  }

  test('Tab out of the open menu closes it, so focus is never hidden behind it', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, pathOf('product:idp-pass', 'de-DE'));
    await page.evaluate(() => window.scrollTo(0, 1200));
    await press(page, '.menu-toggle', 844);
    await page.locator('#site-menu .nav-trigger').last().focus();
    await page.keyboard.press(tabKey(browserName));
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
    const focus = page.locator('main :focus');
    await expect(focus).toBeInViewport();
    expect((await focus.boundingBox())!.y).toBeGreaterThanOrEqual((await headerState(page)).bottom - 1);
  });

  test('from the open menu the skip link leads to the start of the content, in view under the header', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, pathOf('product:idp-pass', 'de-DE'));
    await page.evaluate(() => window.scrollTo(0, 1200));
    await press(page, '.menu-toggle', 844);
    await page.locator('.wordmark').focus();
    const back = tabKey(browserName).replace('Tab', 'Shift+Tab');
    for (let i = 0; i < 3 && !(await page.locator('.skip-link').evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press(back);
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
    await expect.poll(async () => {
      const top = await page.locator('main').evaluate((el) => el.getBoundingClientRect().top);
      const { bottom } = await headerState(page);
      return top >= bottom - 1 && top <= bottom + 40 ? 'under the header' : `main at ${top}, header ends at ${bottom}`;
    }).toBe('under the header');
    await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
  });

  test('a phone menu left open does not turn the wide header into a scroll box: every sub menu stays usable', async ({ page }) => {
    for (const l of LOCALES) {
      for (const size of [{ width: 1024, height: 768 }, { width: 1280, height: 800 }]) {
        await page.setViewportSize({ width: 768, height: 1024 });
        await open(page, pathOf('product:idp-pass', l.code));
        await page.locator('.menu-toggle').click();
        await page.setViewportSize(size);
        const header = page.locator('.site-header');
        await expect.poll(() => header.evaluate((el) => getComputedStyle(el).overflowY)).toBe('visible');
        await expect.poll(async () => { const s = await headerState(page); return s.variable - (s.bottom - s.top); }).toBe(0);
        expect((await headerState(page)).variable).toBeGreaterThan(100);
        for (const trigger of await page.locator('.nav-trigger').all()) {
          await trigger.click();
          const last = page.locator(`#${await trigger.getAttribute('aria-controls')} a`).last();
          await expect(last).toBeInViewport({ ratio: 1 });
          // The link itself is on top at its middle, so it is not cut off and takes the click.
          expect(await last.evaluate((el) => { const r = el.getBoundingClientRect(); return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })).toBe(true);
          await last.click({ trial: true });
          await trigger.click();
        }
      }
    }
  });

  test('turning a phone keeps the open menu and the focus while the header stays narrow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, pathOf('page:home', 'tr-TR'));
    await page.locator('.menu-toggle').click();
    const trigger = page.locator('.nav-trigger').first();
    await trigger.click();
    await trigger.focus();
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(200);
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(trigger).toBeFocused();
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger, 'the open sub menu and the focus stay on the wide header').toBeFocused();
  });

  for (const tag of ['', ' @touch']) {
    test(`640x320: the close button stays in view while the menu scrolls and never covers the focused link${tag}`, async ({ page }) => {
      await page.setViewportSize({ width: 640, height: 320 });
      await open(page, pathOf('product:idp-pass', 'de-DE'));
      await page.evaluate(() => window.scrollTo(0, 1200));
      await press(page, '.menu-toggle', 320);
      const header = page.locator('.site-header');
      const toggle = page.locator('.menu-toggle');
      await page.locator('.nav-trigger').last().evaluate((el) => (el as HTMLElement).click());
      await header.evaluate((el) => { el.scrollTop = el.scrollHeight; });
      await expect(page.locator('#site-menu a').last()).toBeInViewport({ ratio: 1 });
      expect(await header.evaluate((el) => el.scrollTop)).toBeGreaterThan(40);
      await expect(toggle).toBeInViewport({ ratio: 1 });
      expect(await page.locator('.bar').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(await header.evaluate((el) => getComputedStyle(el).backgroundColor));
      // Going back up: each control gets focus fully below the bar.
      const stops = page.locator('#site-menu').locator('a, button').filter({ visible: true });
      for (let i = (await stops.count()) - 1; i >= 0; i--) {
        await stops.nth(i).focus();
        const y = (await stops.nth(i).boundingBox())!.y;
        expect(y).toBeGreaterThanOrEqual((await page.locator('.bar').evaluate((el) => el.getBoundingClientRect().bottom)) - 0.5);
      }
      await header.evaluate((el) => { el.scrollTop = el.scrollHeight; });
      await press(page, '.menu-toggle', 320);
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });
  }

  test('200 % text: a menu opened far down the page stays in view when the phone is turned', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, pathOf('product:idp-pass', 'de-DE'));
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await page.waitForTimeout(300);
    expect((await headerState(page)).tall, 'the bar sticks in portrait').toBe(false);
    await page.evaluate(() => window.scrollTo(0, 1200));
    await press(page, '.menu-toggle', 844);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(300);
    const state = await headerState(page);
    expect(state.top).toBeGreaterThanOrEqual(-state.tuck - 0.5);
    expect(state.top).toBeLessThanOrEqual(0);
    await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.menu-toggle')).toBeInViewport({ ratio: 0.8 });
    const last = page.locator('#site-menu .nav-trigger').last();
    await page.mouse.move(400, 300);
    await page.mouse.wheel(0, 3000);
    await expect(last).toBeInViewport({ ratio: 0.9 });
    // Closed, the bar is too high for this view: the header leaves its sticky place as before.
    await press(page, '.menu-toggle', 390);
    await expect.poll(async () => (await headerState(page)).tall).toBe(true);
  });

  test('when the bar alone is too high the header does not stick, open or closed', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 320 });
    await open(page, pathOf('product:idp-pass', 'de-DE'));
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await expect.poll(async () => (await headerState(page)).tall).toBe(true);
    await page.locator('.menu-toggle').click();
    await page.waitForTimeout(100);
    expect((await headerState(page)).tall).toBe(true);
  });
});

test.describe('menu button icon', () => {
  const lines = (page: Page) =>
    page.locator('.menu-toggle .menu-line').evaluateAll((els) => els.map((el) => {
      const s = getComputedStyle(el);
      const m = new DOMMatrixReadOnly(s.transform === 'none' ? undefined : s.transform);
      return { angle: Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI), opacity: Number(s.opacity), duration: s.transitionDuration, curve: s.transitionTimingFunction };
    }));
  const angles = async (page: Page) => (await lines(page)).map((x) => [x.angle, x.opacity]);

  test('the three lines become a cross while the menu is open, and lines again after', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page, pathOf('page:home', 'tr-TR'));
    const toggle = page.locator('.menu-toggle');
    expect(await angles(page)).toEqual([[0, 1], [0, 1], [0, 1]]);
    for (const x of await lines(page)) {
      expect(new Set(x.duration.split(', '))).toEqual(new Set(['0.24s']));
      expect(x.curve).toContain('cubic-bezier(0.65, 0, 0.35, 1)');
    }
    const before = await toggle.boundingBox();
    await toggle.click();
    // The state is told at once; only the picture moves.
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    await expect.poll(() => angles(page)).toEqual([[45, 1], [0, 0], [-45, 1]]);
    expect(await toggle.boundingBox()).toEqual(before);
    // Two quick clicks turn back half way and still end as a cross.
    await toggle.click();
    await toggle.click();
    await expect.poll(() => angles(page)).toEqual([[45, 1], [0, 0], [-45, 1]]);
    await toggle.click();
    await expect.poll(() => angles(page)).toEqual([[0, 1], [0, 1], [0, 1]]);
  });

  test('with reduced motion the cross appears without a visible turn', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page, pathOf('page:home', 'tr-TR'));
    for (const x of await lines(page)) for (const d of x.duration.split(', ')) expect(parseFloat(d) * 1000).toBeLessThanOrEqual(1);
    await page.locator('.menu-toggle').click();
    await expect.poll(() => angles(page)).toEqual([[45, 1], [0, 0], [-45, 1]]);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the primary action shows once: in the open menu on a phone, in the bar on a wide screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page, pathOf('page:home', 'de-DE'));
    await expect(shown(page)).toHaveCount(1);
    await expect(page.locator('#site-menu a[href*="intent=sales"]')).toBeVisible();
    await page.setViewportSize({ width: 1366, height: 900 });
    await expect(shown(page)).toHaveCount(1);
    await expect(page.locator('.bar .primary-action')).toBeVisible();
  });
});
