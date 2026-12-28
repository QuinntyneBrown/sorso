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
