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
    const filter = site.chip(width === 360 ? /^Cans/ : /^Eska/);
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    await expect(filter).toHaveCSS('text-decoration-line', 'underline');
    if (width === 360) {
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
