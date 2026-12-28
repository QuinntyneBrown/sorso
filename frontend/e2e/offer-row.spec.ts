import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-006.2 (part), L2-006.9 (part)
test('collapsed phone rows show the actual pack beside each unit amount', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open();
  await expect(site.rankedPrices.first()).toHaveText('$0.27');
  await expect(site.rowPack(0, '$3.29 for 24 × 500 mL')).toBeVisible({ timeout: 1500 });
  await expect(site.rankedPrices.nth(2)).toHaveText('$0.74');
  await expect(site.rowPack(2, '$4.44 for 6 × 1 L')).toBeVisible();
  await site.unit('500 mL').click();
  await expect(site.rankedPrices.nth(2)).toHaveText('$0.37');
  await expect(site.rowPack(2, '$4.44 for 6 × 1 L')).toBeVisible();
  await expect(site.rowDetails).toHaveCount(0);
  expect(await site.documentRoot.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(360);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(site.rowPack(0, '$3.29 for 24 × 500 mL')).toHaveCount(1, { timeout: 1200 });
});
