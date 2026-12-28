import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-006.1, L2-006.6
test('the first five ranked prices open to the full order and tied ranks', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.showAllRanked).toHaveText('Show all 9 ranked offers', { timeout: 2000 });
  await expect(site.rankedRows).toHaveCount(5);
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  await site.showAllRanked.press('Enter');
  await expect(site.rankedStore(5)).toBeFocused();
  await expect(site.showAllRanked).toHaveCount(0);
  await expect(site.priceRanks).toHaveText([1, 2, 3, 4, 5, 6, 6, 8, 9].map((n) => 'Rank ' + n));
  await expect(site.rankedPrices).toHaveText([
    '$0.27', '$0.50', '$0.74', '$0.92', '$1.25', '$1.35', '$1.35', '$1.52', '$2.84',
  ]);
});

// Traces to: L2-006.7
test('the short unranked list retains cheaper shelves and opens to seven unique offers', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.showAllUnranked).toHaveText('Show all 7 unranked offers', { timeout: 2000 });
  await expect(site.unrankedRows).toHaveCount(2);
  await expect(site.unrankedStore(0)).toHaveAccessibleName(/No Frills/);
  await expect(site.unrankedStore(1)).toHaveAccessibleName(/Real Canadian Superstore/);
  await site.showAllUnranked.press('Enter');
  await expect(site.unrankedStore(2)).toBeFocused();
  await expect(site.unrankedRows).toHaveCount(7);
  await expect(site.rankedRows).toHaveCount(5);
  expect(new Set(await site.visibleIds()).size).toBe(12);
  await expect(site.showAllUnranked).toHaveCount(0);
});

// Traces to: L2-006.7
test('a different best flyer keeps every lower shelf beyond the first two', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((o: { id: string }) => o.id !== 'foodbasics-selection-spring-24x500-329');
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.heroStore).toContainText('Metro');
  await expect(site.unrankedRows).toHaveCount(4, { timeout: 2000 });
  await expect(site.unrankedStore(2)).toHaveAccessibleName(/Walmart/);
  await expect(site.unrankedStore(3)).toHaveAccessibleName(/Loblaws/);
  await expect(site.showAllUnranked).toHaveText('Show all 7 unranked offers');
});

// Traces to: L2-006.6, L2-006.7, L2-016.2 (part)
test('short list controls follow filters and remember each expansion independently', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.showAllUnranked).toBeVisible();
  await site.waterKind.selectOption('sparkling');
  await expect(site.rankedRows).toHaveCount(7, { timeout: 1500 });
  await expect(site.unrankedRows).toHaveCount(2);
  await expect(site.showAllRanked).toHaveCount(0);
  await expect(site.showAllUnranked).toHaveCount(0);
  await site.waterKind.selectOption('still');
  await expect(site.rankedRows).toHaveCount(2);
  await expect(site.unrankedRows).toHaveCount(5);
  await expect(site.showAllUnranked).toHaveCount(0);
  await site.waterKind.selectOption('any');
  await expect(site.rankedRows).toHaveCount(5);
  await site.showAllRanked.click();
  await expect(site.unrankedRows).toHaveCount(2);
  await site.storeFilter.selectOption('metro-iona');
  await expect(site.showAllRanked).toHaveCount(0);
  await expect(site.showAllUnranked).toHaveCount(0);
  await site.storeFilter.selectOption('');
  await expect(site.rankedRows).toHaveCount(9);
  await expect(site.unrankedRows).toHaveCount(2);
  await expect(site.showAllUnranked).toBeVisible();
});
