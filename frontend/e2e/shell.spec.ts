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
