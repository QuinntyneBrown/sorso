import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-001.5, L2-002.5 (part), L2-029.1 (part), L2-035.5 (part)
test('each qualifying shelf price has its own confirmation, date and source', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.shelfSources).toHaveCount(2, { timeout: 2000 });
  await expect(site.shelfTip).toContainText('No Frills lists 24 × 500 mL at $2.98');
  await expect(site.shelfTip).toContainText('Real Canadian Superstore lists 24 × 500 mL at $3.29');
  await expect(site.shelfTip).toContainText('Shelf price, confirm in store.');
  await expect(site.shelfTip).toContainText('Checked Dec 24');
  await expect(site.shelfTip).not.toContainText('Loblaws');
  for (const link of await site.shelfSources.all()) {
    await expect(link).toHaveAttribute('href', 'https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
  }
});

// Traces to: L2-035.2 (part)
test('a different winning flyer brings the national shelf caveat into view', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((offer: { id: string }) => offer.id !== 'foodbasics-selection-spring-24x500-329');
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.shelfTip).toContainText('A national middle price for the chain, collected Dec 23, 2026');
  await expect(site.shelfTip).toContainText('Checked Dec 23');
});
