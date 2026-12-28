import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from './guard';
import { Site } from './pages/site.page';

const fixed: {
  stores: { id: string; name: string; address: string }[];
  offers: { id: string; storeId: string; productName: string; sourceUrl: string }[];
} = JSON.parse(readFileSync(path.join(__dirname, 'fixtures/catalog.source.json'), 'utf8'));

const main = {
  '/': 'Best Buy of the Week',
  '/lista': 'La Mia Lista',
  '/compare': 'Compare deals',
  '/guide': 'In the water aisle',
  '/chat': 'Ask sorso.',
};

for (const [route, title] of Object.entries(main)) {
  // Traces to: L2-037.1
  test('direct static page ' + route, async ({ page }) => {
    const site = new Site(page);
    const response = await site.open(route);
    expect(response?.status()).toBe(200);
    await expect(site.heading).toHaveText(title);
  });
}

for (const store of fixed.stores) {
  // Traces to: L2-037.1, L2-020.3
  test('direct static store ' + store.id, async ({ page }) => {
    const site = new Site(page);
    const response = await site.open('/store/' + store.id);
    expect(response?.status()).toBe(200);
    await expect(site.dialog).toHaveAccessibleName(store.name.split(' (')[0]);
    await expect(site.dialog).toContainText(store.address);
  });
}

for (const offer of fixed.offers) {
  // Traces to: L2-037.1, L2-027.1
  test('direct static deal ' + offer.id, async ({ page }) => {
    const site = new Site(page);
    const response = await site.open('/deal/' + offer.id);
    expect(response?.status()).toBe(200);
    const store = fixed.stores.find(item => item.id === offer.storeId)!;
    await expect(site.heading).toHaveText(store.name.split(' (')[0]);
    await expect(site.dealCard).toContainText(offer.productName);
    await expect(site.dealSource(offer.productName + ' at ' + store.name.split(' (')[0])).toHaveAttribute('href', offer.sourceUrl);
  });
}

// Traces to: L2-037.2
test('an unknown static path returns 404 and links back to the prices', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(/^console error: Failed to load resource: .*status of 404 .*\/missing-page\)$/);
  const response = await site.open('/missing-page');
  expect(response?.status()).toBe(404);
  expect(await response?.text()).toBe(readFileSync(path.join(__dirname, '../../dist/404.html'), 'utf8'));
  await expect(page).toHaveURL('/missing-page');
  await expect(site.heading).toHaveText('Page not found');
  await expect(site.pricesFromMissingPage).toHaveAttribute('href', '/');
  await site.pricesFromMissingPage.press('Enter');
  await expect(page).toHaveURL('/');
  await expect(site.heroPrice).toHaveText('$0.27');
});
