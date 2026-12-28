import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from './guard';
import { Site } from './pages/site.page';

const fixed: {
  stores: { id: string; name: string; address: string; phone: string; sourceUrls: string[] }[];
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
  // Traces to: L2-037.1, L2-020.3, L2-055.2
  test('direct static store ' + store.id, async ({ page }) => {
    const site = new Site(page);
    const response = await site.open('/store/' + store.id);
    expect(response?.status()).toBe(200);
    await expect(site.dialog).toHaveAccessibleName(store.name.split(' (')[0]);
    await expect(site.dialog).toContainText(store.address);
    await checkLinks(site);
  });
}

for (const offer of fixed.offers) {
  // Traces to: L2-037.1, L2-027.1, L2-055.2
  test('direct static deal ' + offer.id, async ({ page }) => {
    const site = new Site(page);
    const response = await site.open('/deal/' + offer.id);
    expect(response?.status()).toBe(200);
    const store = fixed.stores.find(item => item.id === offer.storeId)!;
    await expect(site.heading).toHaveText(store.name.split(' (')[0]);
    await expect(site.dealCard).toContainText(offer.productName);
    await expect(site.dealSource(offer.productName + ' at ' + store.name.split(' (')[0])).toHaveAttribute('href', offer.sourceUrl);
    await checkLinks(site);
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

const references = [
  'https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/information-product/frequently-asked-questions-about-bottled-water.html',
  'https://www.peelregion.ca/water/drinking-water/water-quality/water-quality-reports',
];
const destinations = new Set([
  ...references,
  ...fixed.offers.map(offer => offer.sourceUrl),
  ...fixed.stores.flatMap(store => [
    ...store.sourceUrls,
    'tel:' + store.phone.replace(/\D/g, ''),
    'https://www.google.com/maps/dir/?api=1&origin=L5A+4E6,+Mississauga,+ON&destination=' + encodeURIComponent(store.address),
    'https://maps.apple.com/?saddr=L5A+4E6,+Mississauga,+ON&daddr=' + encodeURIComponent(store.address),
  ]),
]);

async function checkLinks(site: Site) {
  const links = await site.outboundLinks();
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    expect(destinations.has(link.href), link.href).toBe(true);
    if (link.href.startsWith('tel:')) continue;
    expect(link.target, link.href).toBe('_blank');
    expect(link.rel, link.href).toEqual(['noopener', 'noreferrer']);
  }
  return links.map(link => link.href);
}

for (const route of Object.keys(main)) {
  // Traces to: L2-055.2
  test('public outbound links on ' + route, async ({ page }) => {
    const site = new Site(page);
    const ids = fixed.offers.slice(0, 2).map(offer => offer.id);
    if (route === '/lista') {
      await site.openTicket(ids);
      await expect(site.ticketLines).toHaveCount(2);
    } else if (route === '/compare') {
      await site.openComparison(ids);
      await expect(site.comparisonProducts).toHaveCount(2);
    } else {
      await site.open(route);
      if (route === '/') await site.homeFigures();
      if (route === '/guide') await expect(site.guidePacks).toHaveCount(3);
      if (route === '/chat') {
        await site.ask('Where is Metro?');
        await expect(site.chatStoreSource).toBeVisible();
        await site.ask('When does the Eska flyer end?');
        await expect(site.chatPriceSource).toBeVisible();
      }
    }
    const links = await checkLinks(site);
    if (route === '/guide') expect(links).toEqual(expect.arrayContaining(references));
  });
}
