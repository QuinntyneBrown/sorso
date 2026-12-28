import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-017.1, L2-017.5, L2-006.1 (part)
test('cheapest order stays the same in all three display units', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.rankedPrices).toHaveText([
    '$0.27', '$0.50', '$0.74', '$0.92', '$1.25', '$1.35', '$1.35', '$1.52', '$2.84',
  ], { timeout: 2500 });
  const ids = await site.rankedIds();
  expect(new Set(ids).size).toBe(9);
  for (const [label, price] of [['500 mL', '$0.14'], ['24-pack', '$3.29'], ['$/L', '$0.27']]) {
    await site.unit(label).click();
    await expect(site.rankedPrices.first()).toHaveText(price);
    expect(await site.rankedIds()).toEqual(ids);
  }
});
