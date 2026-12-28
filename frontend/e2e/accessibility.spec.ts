import { expect, test } from './guard';
import { Site } from './pages/site.page';

for (const width of [360, 1280]) {
  // Traces to: L2-048.7
  test('forced colours distinguish selected controls at ' + width + 'px', async ({ page }) => {
    const site = new Site(page);
    await page.emulateMedia({ forcedColors: 'active' });
    await page.setViewportSize({ width, height: 740 });
    await site.open();
    await site.unit('24-pack').click();
    await expect(site.selectedUnitLabel).toHaveCSS('text-decoration-line', 'underline', { timeout: 1500 });
    await expect(site.unitLabels.first()).toHaveCSS('text-decoration-line', 'none');
    await expect(site.activeDestination).toHaveCSS('text-decoration-line', 'underline');
    await expect(site.mainLinks.nth(1)).toHaveCSS('text-decoration-line', 'none');
    if (width === 1280) {
      await site.openFilters.press('Enter');
      const filter = site.filterCheck(/^Eska/);
      await filter.press('Space');
      await expect(filter).toBeChecked();
      await expect(filter).toBeFocused();
      await expect(filter).toHaveCSS('appearance', 'auto');
      await site.applyFilterSheet.press('Enter');
      await expect(site.brand).toHaveValue('eska');
    } else {
      const filter = site.chip(/^Cans/);
      await filter.click();
      await expect(filter).toHaveAttribute('aria-pressed', 'true');
      await expect(filter).toHaveCSS('text-decoration-line', 'underline');
      const closest = site.chip(/^Closest$/);
      await closest.click();
      await expect(closest).toHaveAttribute('aria-pressed', 'true');
      await expect(closest).toHaveCSS('text-decoration-line', 'underline');
      await expect(site.chip(/^Cheapest$/)).toHaveCSS('text-decoration-line', 'none');
    }
    await site.mainLinks.nth(1).click();
    await expect(site.activeDestination).toHaveAccessibleName('Compare');
    await expect(site.activeDestination).toHaveCSS('text-decoration-line', 'underline');
    await expect(site.mainLinks.first()).toHaveCSS('text-decoration-line', 'none');
  });
}

// Traces to: L2-048.8
test('short windows give at least half the height to scrolling prices', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 501 });
  await site.open();
  await expect(site.count).toBeVisible();
  await expect(site.header).toHaveCSS('position', 'sticky');
  await expect(site.sortDock).toHaveCSS('position', 'sticky');
  for (const [width, height] of [[360, 500], [640, 320], [360, 240], [1280, 500]]) {
    await page.setViewportSize({ width, height });
    await site.count.evaluate(el => el.scrollIntoView({ block: 'start' }));
    await expect(site.header).toHaveCSS('position', 'relative', { timeout: 1500 });
    await expect(site.header).not.toBeInViewport();
    if (width < 768) {
      await expect(site.sortDock).toHaveCSS('position', 'static');
      await expect(site.mainNavigation).toHaveCSS('position', 'fixed');
      const tabs = (await site.mainNavigation.boundingBox())!;
      expect(tabs.y).toBeGreaterThanOrEqual(height / 2);
      await expect(site.mainNavigation).toBeInViewport({ ratio: 1 });
      await site.openFilters.scrollIntoViewIfNeeded();
      await expect(site.openFilters).toBeInViewport({ ratio: 1 });
    }
    expect(await site.overflow()).toBeLessThanOrEqual(0);
  }
});

// Traces to: L2-048.5
test('phone controls survive text spacing overrides', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await page.addStyleTag({ content: `
    * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
    p { margin-block-end: 2em !important; }
  ` });
  await expect(site.count).toBeVisible();
  await site.settle();
  expect(await site.overflow()).toBeLessThanOrEqual(0);
  expect(await site.clippedLabels()).toEqual([]);
  await site.unit('24-pack').click();
  await expect(site.heroPrice).toHaveText('$3.29');
  await site.openFilters.click();
  await expect(site.dialog).toBeVisible();
  expect(await site.clippedLabels()).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(site.openFilters).toBeFocused();
  for (const link of await site.mainLinks.all()) {
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'page');
    expect(await site.overflow()).toBeLessThanOrEqual(0);
    expect(await site.clippedLabels()).toEqual([]);
  }
});

// Traces to: L2-048.3
test('phone targets have room for a pointer including sources and dialog actions', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await expect(site.count).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(await site.smallTargets()).toEqual([]);
  for (const action of [site.heroDirections, site.openFilters, site.themeToggle]) {
    const box = (await action.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
  await site.openFilters.click();
  await expect(site.closeDialog).toBeVisible();
  await site.waitForDialogPosition();
  for (const action of [site.closeDialog, site.applyFilterSheet]) {
    const box = (await action.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
  expect(await site.smallTargets()).toEqual([]);
  await site.closeDialog.click();
  for (const path of ['/guide', '/chat', '/compare', '/lista', '/deal/metro-eska-spring-24x500-599', '/store/metro-iona']) {
    await page.goto(path);
    await site.settle();
    expect(await site.smallTargets(), path).toEqual([]);
  }
});

// Traces to: L2-048.6
test('shoppers can read the price and selection state without colour', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await page.addStyleTag({ content: 'html { filter: grayscale(1); }' });
  await expect(site.heading).toHaveText('Best Buy of the Week');
  await expect(site.shelfTip).toContainText('Shelf price, confirm in store.');
  await expect(site.activeDestination).toHaveAccessibleName('Prices');
  expect(await site.activeTabMark()).toBe('3px');
  await site.saveBest.click();
  await expect(site.saveBest).toContainText('Saved to');
  await page.clock.fastForward(11 * 24 * 60 * 60 * 1000);
  await expect(site.staleNotice).toBeVisible();
  await expect(site.noCurrent).toContainText('Last checked Dec 27, 2026.');
});

// Traces to: L2-048.6
test('a failed catalog explains its state without colour', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(/^console warning: sorso: the price catalog did not load \(/);
  await page.route('**/data/catalog.*.json', route => route.fulfill({ json: {} }));
  await site.open();
  await page.addStyleTag({ content: 'html { filter: grayscale(1); }' });
  await expect(site.loadAlert).toContainText('The price list failed to load.', { timeout: 1500 });
  await expect(site.retryLoad).toBeVisible();
});

// Traces to: L2-049.1
test('reduced motion leaves no moving header, drawer, filters or water', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  const still = async () => {
    await expect(site.documentRoot).toHaveCSS('scroll-behavior', 'auto');
    expect(await site.headerBar.evaluate(el => getComputedStyle(el, '::before').transitionDuration)).toBe('0s');
    expect(await page.evaluate(() => document.getAnimations().map(a => a.playState))).toEqual([]);
  };
  await expect(site.dollarNumber).toHaveText('7.3');
  await expect(site.pendingBottles).toHaveCount(0);
  await site.bottleRow.scrollIntoViewIfNeeded();
  await expect(site.bottles.first()).toHaveCSS('transition-duration', '0s');
  await still();
  await site.openFilters.click();
  await expect(site.dialog).toBeVisible();
  await still();
  await page.keyboard.press('Escape');
  await expect(site.dialog).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  await site.heroDossier.click();
  await expect(site.dossierTitle).toBeVisible();
  await still();
});

// Traces to: L2-049.2
test('loading motion finishes within five seconds even if prices are still pending', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const release = await site.holdCatalog();
  try {
    await expect(site.homeBusy).toBeVisible();
    const animations = await site.homeBusy.evaluate(area => area.getAnimations({ subtree: true }).map(a => {
      const timing = a.effect!.getComputedTiming();
      return { duration: timing.activeDuration, cycle: Number(timing.duration), iterations: timing.iterations };
    }));
    expect(animations.length).toBeGreaterThan(0);
    for (const animation of animations) {
      expect(animation.duration).toBeLessThanOrEqual(5000);
      if (animation.iterations > 1) expect(animation.cycle).toBeGreaterThanOrEqual(1000 / 3);
    }
  } finally {
    await release();
  }
  await expect(site.heroPrice).toBeVisible();
});

// Traces to: L2-049.3, L2-047.4 (part)
test('Italian names retain their language in English pages and live messages', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await expect(site.documentRoot).toHaveAttribute('lang', 'en-CA');
  await expect(site.sortAnnouncement).toBeEmpty();
  await site.saveBest.click();
  await expect(site.toast).toContainText('Added to La Mia Lista.');
  expect(await site.unmarkedItalian()).toEqual([]);
  await site.chip(/^Il Sorso$/).click();
  await expect(site.sortAnnouncement).toHaveText('Sorted by highest Il Sorso');
  expect(await site.unmarkedItalian()).toEqual([]);
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const route of ['/lista', '/guide', '/chat', '/compare', '/store/metro-iona', '/deal/metro-eska-spring-24x500-599']) {
    await page.goto(route);
    await expect(site.documentRoot).toHaveAttribute('lang', 'en-CA');
    await expect(site.heading).toBeAttached();
    await expect(site.buildLine).toContainText('Catalog schema');
    expect(await site.unmarkedItalian(), route).toEqual([]);
  }
});
