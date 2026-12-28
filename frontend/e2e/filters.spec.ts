import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-016.2
test('the distance control offers three radii and keeps only the four nearby offers', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  const choices = ['Any', '2 km', '5 km', '10 km'];
  await expect(site.distanceOptions).toHaveText(choices, { timeout: 2000 });
  await site.distance.selectOption('2');
  await expect(site.count).toHaveText('4 offers: 2 ranked, 2 unranked');
  await expect(site.rowStores).toHaveCount(4);
  expect((await site.rowStores.allTextContents()).sort()).toEqual([
    'Food Basics & Pharmacy', 'Food Basics & Pharmacy', 'Food Basics & Pharmacy', 'FreshCo',
  ]);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.openFilters.click();
  await expect(site.distanceOptions).toHaveText(choices);
  await expect(site.distance).toHaveValue('2');
});
