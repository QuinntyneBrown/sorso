import { expect, test } from './guard';
import { Site } from './pages/site.page';

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';
const shelf = 'nofrills-shelf-spring-24x500-298';

// Traces to: L2-027.6 (part), L2-035.5 (part)
test('sharing the best buy qualifies each shelf observation and preserves the sources', async ({ page }) => {
  const site = new Site(page);
  await site.captureShares();
  await site.open(`/deal/${food}`);
  await site.shareDeal.press('Enter');
  const [{ text }] = await site.sharedDeals();
  expect(text).toContain("Vito's No Frills");
  expect(text).toContain('Real Canadian Superstore');
  for (const amount of ['$2.98', '$3.29']) expect(text).toContain(`Listed ${amount} for 24 × 500 mL`);
  expect(text?.match(/confirm in store/g)).toHaveLength(2);
  expect(text?.match(/Checked on Dec 24, 2026/g)).toHaveLength(2);
  expect(text).toContain('https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
  expect(text).toContain('https://www.flyerdeals.ca/stores/food-basics/specials/selection-spring-water-offer-73528669/');
  await page.goto(`/deal/${metro}`);
  await site.shareDeal.press('Enter');
  expect((await site.sharedDeals())[0].text).not.toContain('No Frills');
});
