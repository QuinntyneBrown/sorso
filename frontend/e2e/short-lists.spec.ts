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
