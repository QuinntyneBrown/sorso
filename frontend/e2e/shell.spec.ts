import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-050.2 (part), L2-063.1 (part)
test('base text and page width follow the design tokens in both themes', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ colorScheme: 'light' });
  await site.open('/guide');
  await expect(site.canvas).toHaveCSS('font-size', '17px', { timeout: 1500 });
  await expect(site.canvas).toHaveCSS('font-family', /Archivo/);
  await expect(site.canvas).toHaveCSS('line-height', '26.35px');
  await expect(site.canvas).toHaveCSS('background-color', 'rgb(242, 248, 250)');
  await expect(site.canvas).toHaveCSS('color', 'rgb(9, 41, 58)');
  for (const [width, gutter, total] of [[360, 20, 360], [1280, 64, 1280], [2000, 96, 1552]]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(site.pageContainer).toHaveCSS('padding-left', gutter + 'px');
    await expect(site.pageContainer).toHaveCSS('padding-right', gutter + 'px');
    await expect(site.pageContainer).toHaveCSS('width', total + 'px');
  }
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(site.canvas).toHaveCSS('background-color', 'rgb(6, 26, 36)');
  await expect(site.canvas).toHaveCSS('color', 'rgb(234, 246, 251)');
});


// Traces to: L2-063.1 (part), L2-050.3 (part)
test('the sorso home mark fits the header and stays usable after scrolling', async ({ page }) => {
  const site = new Site(page);
  await site.open('/guide');
  await expect(site.homeLink).toHaveAttribute('href', '/');
  await expect(site.wordmark).toHaveAttribute('viewBox', '0 0 220 70', { timeout: 1400 });
  for (const [width, height, bar] of [[360, 31, 72], [768, 33, 92], [1280, 48, 92]]) {
    await page.setViewportSize({ width, height: 720 });
    await expect(site.wordmark).toHaveCSS('height', height + 'px');
    await expect(site.headerBar).toHaveCSS('height', bar + 'px');
    await expect(site.homeLink).toBeInViewport({ ratio: 1 });
    expect(await site.overflow(), 'header at ' + width).toBeLessThanOrEqual(0);
  }
  await page.evaluate(() => scrollTo(0, 400));
  await expect(site.headerBar).toHaveCSS('height', '68px');
  await expect(site.homeLink).toBeInViewport({ ratio: 1 });
  await site.themeToggle.click();
  await expect(site.wordmark).toHaveCSS('color', 'rgb(234, 246, 251)');
  await site.homeLink.press('Enter');
  await expect(page).toHaveURL('/');
  await expect(site.heroPrice).toBeVisible();
});


const destinations = ['Prices', 'Compare', 'La Mia Lista', 'Guide', 'Chat'];

// Traces to: L2-063.2
test('desktop navigation marks one current view from the tablet breakpoint', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 768, height: 800 });
  await site.open('/guide?from=home');
  await expect(site.headerLinks).toHaveText(destinations, { timeout: 1400 });
  await expect(site.mainNavigation).toHaveCount(1);
  await expect(site.activeDestination).toHaveText('Guide');
  for (const [index, label] of destinations.entries()) {
    const link = site.headerLinks.nth(index);
    await link.press('Enter');
    await expect(site.activeDestination).toHaveText(label);
    await expect(site.activeDestination).toHaveAttribute('aria-current', 'page');
    await expect.poll(site.activeUnderline).toBe('matrix(1, 0, 0, 1, 0, 0)');
    await expect(link).toBeInViewport({ ratio: 1 });
    expect(await site.overflow()).toBeLessThanOrEqual(0);
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(site.headerLinks).toHaveText(destinations);
  await expect(site.activeDestination).toHaveText('Chat');
});


// Traces to: L2-063.3
test('phone navigation fixes five large destinations above the safe area', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open('/guide');
  await expect(site.mainNavigation).toHaveCSS('position', 'fixed', { timeout: 1500 });
  for (const width of [360, 767]) {
    await page.setViewportSize({ width, height: 740 });
    await expect(site.mainNavigation).toHaveCount(1);
    await expect(site.headerLinks).toHaveCount(0);
    await expect(site.mainLinks).toHaveCount(5);
    for (const [i, label] of destinations.entries()) {
      const link = site.mainLinks.nth(i);
      await expect(link).toHaveAccessibleName(label);
      const box = (await link.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
      await expect(link).toBeInViewport({ ratio: 1 });
    }
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await expect(site.activeDestination).toHaveText('Guide');
    expect(await site.activeTabMark()).toBe('3px');
    const bar = (await site.mainNavigation.boundingBox())!;
    expect(bar.y + bar.height).toBe(740);
    const end = (await site.footer.boundingBox())!;
    expect(end.y + end.height).toBeLessThanOrEqual(bar.y + 1);
  }
  await site.mainLinks.nth(1).press('Enter');
  await expect(site.activeDestination).toHaveText('Compare');
  await page.setViewportSize({ width: 768, height: 740 });
  await expect(site.mainNavigation).toHaveCount(1);
  await expect(site.headerLinks).toHaveCount(5);
});


// Traces to: L2-063.4
test('navigation counts follow compare and save on both sides of 768px', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  const check = async (compared: boolean, saved: boolean) => {
    for (const width of [320, 360, 767, 768, 1280]) {
      await page.setViewportSize({ width, height: 780 });
      const comparison = compared ? 'Compare (1)' : 'Compare';
      const list = saved ? 'La Mia Lista (1)' : 'La Mia Lista';
      await expect(site.compareLink).toHaveAccessibleName(comparison);
      await expect(site.listaLink).toHaveAccessibleName(list);
      await expect(site.compareLink).toHaveText(comparison);
      await expect(site.listaLink).toHaveText(list);
      for (const link of [site.compareLink, site.listaLink]) {
        expect(await link.evaluate(node => node.scrollWidth <= node.clientWidth + 1), 'count fits at ' + width).toBe(true);
      }
    }
  };
  await check(false, false);
  await site.compareBest.press('Enter');
  await site.saveBest.press('Enter');
  await check(true, true);
  await site.compareBest.press('Enter');
  await check(false, true);
  await site.listaLink.press('Enter');
  await site.removeTicketLine.press('Enter');
  await check(false, false);
});


// Traces to: L2-063.1 (part), L2-008.6
test('price units highlight one 44px label and move with the arrow keys', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open();
  await expect(site.unitLabels).toHaveText(['$/L', '500 mL', '24-pack'], { timeout: 1500 });
  for (const label of await site.unitLabels.all()) {
    const box = (await label.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    expect(await label.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
  }
  await expect(site.selectedUnitLabel).toHaveText('$/L');
  await expect(site.selectedUnitLabel).toHaveCSS('background-color', 'rgb(9, 41, 58)');
  await site.unit('$/L').press('ArrowRight');
  await expect(site.selectedUnitLabel).toHaveText('500 mL');
  await expect(site.unit('500 mL')).toBeFocused();
  await expect(site.selectedUnitLabel).toHaveCSS('outline-width', '3px');
  await expect(site.unitNotice).toHaveText('Prices shown per 500 millilitre bottle');
  await site.themeToggle.click();
  await expect(site.selectedUnitLabel).toHaveCSS('background-color', 'rgb(234, 246, 251)');
  await site.unit('24-pack').press('Enter');
  await expect(site.selectedUnitLabel).toHaveText('24-pack');
  await expect(site.heroPrice).toHaveText('$3.29');
});


// Traces to: L2-042.3, L2-063.1
test('the theme button names the current choice and shows the other theme', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ colorScheme: 'light' });
  await site.open();
  await site.unit('$/L').focus();
  await page.keyboard.press('Tab');
  await expect(site.themeToggle).toBeFocused();
  await expect(site.themeToggle).toHaveAccessibleName('Theme: light. Switch to dark');
  await expect(site.themeMoon).toBeVisible({ timeout: 1200 });
  await expect(site.themeSun).toBeHidden();
  await expect(site.themeToggle).toHaveCSS('width', '44px');
  await expect(site.themeToggle).toHaveCSS('height', '44px');
  await expect(site.themeToggle).toHaveCSS('outline-width', '3px');
  await site.themeToggle.press('Space');
  await expect(site.themeToggle).toBeFocused();
  await expect(site.themeToggle).toHaveAccessibleName('Theme: dark. Switch to light');
  await expect(site.themeSun).toBeVisible();
  await expect(site.themeMoon).toBeHidden();
  await expect(site.documentRoot).toHaveAttribute('data-theme', 'dark');
});
