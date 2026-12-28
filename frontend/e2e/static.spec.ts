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
  // Traces to: L2-037.1, L2-054.1
  test('direct static page ' + route, async ({ page }) => {
    const site = new Site(page);
    const response = await site.open(route);
    expect(response?.status()).toBe(200);
    await expect(site.heading).toHaveText(title);
    if (route === '/') {
      await site.calculatorRegion.scrollIntoViewIfNeeded();
      await expect(site.stickerPrice).toBeVisible();
    }
    expect(await site.privilegedControls()).toEqual([]);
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
  expect(await site.privilegedControls()).toEqual([]);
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

for (const section of ['store', 'deal']) {
  for (const id of ['unknown', 'bad%20id']) {
    // Traces to: L2-056.2
    test(`unrecognized route ID in ${section}/${id} leaves choices alone`, async ({ page, guard }) => {
      const site = new Site(page);
      const route = '/' + section + '/' + id;
      guard.allow(new RegExp('^console error: Failed to load resource: .*status of 404 .*' + route + '\\)$'));
      const response = await site.open(route);
      expect(response?.status()).toBe(404);
      const store = section === 'store';
      await expect(site.heading).toHaveText(store ? 'Store not found' : 'Offer not found');
      await expect(site.dialog).toHaveCount(0);
      await expect(site.shareDeal).toHaveCount(0);
      expect(await page.evaluate(() => [localStorage.getItem('sorso.v1.lista'), localStorage.getItem('sorso.v1.compare')]))
        .toEqual([null, null]);
      const link = store ? site.allStoresFromMissing : site.currentOffers;
      await link.press('Enter');
      await expect(page).toHaveURL(store ? '/#radar' : '/#leaderboard');
      await expect(store ? site.radarRows.first() : site.rankedRows.first()).toBeVisible();
    });
  }
}

// Traces to: L2-056.2, L2-041.3 (part), L2-026.5
test('malformed saved IDs are removed while retired ticket entries stay removable', async ({ page }) => {
  const site = new Site(page);
  const [food, metro] = fixed.offers.map(offer => offer.id);
  const values = ['bad id', food, 'retired-offer', '+', metro];
  await site.openTicket(values);
  await expect(site.ticketLines).toHaveCount(3);
  await expect(site.ticketLines.nth(1)).toContainText('No longer listed');
  expect((await site.savedTicket()).map(entry => entry.id)).toEqual([food, 'retired-offer', metro]);
  await site.removeUnlisted.press('Enter');
  await expect(site.ticketLines).toHaveCount(2);
  expect(await site.ticketIds()).toEqual([food, metro]);
});

// Traces to: L2-056.2, L2-041.3 (part)
test('malformed saved IDs do not displace listed comparisons', async ({ page }) => {
  const site = new Site(page);
  const [food, metro] = fixed.offers.map(offer => offer.id);
  await site.openComparison(['bad id', food, 'retired-offer', '+', metro]);
  await expect(site.comparisonProducts).toHaveCount(2);
  expect(await site.savedComparison()).toEqual([food, metro]);
});

// Traces to: L2-054.1
test('the public page check rejects sign-in, upload and server form controls', async ({ page }) => {
  const site = new Site(page);
  for (const [fixture, reports] of [
    ['<button>Sign in</button>', ['account']],
    ['<input type="password">', ['account']],
    ['<input type="file">', ['upload']],
    ['<a href="/admin">Settings</a>', ['account']],
    ['<form action="/send"></form>', ['server form', 'uncancelled submit']],
    ['<button formaction="/send">Send</button>', ['server form']],
  ] as const) {
    await page.setContent(fixture);
    expect(await site.privilegedControls(), fixture).toEqual(reports);
  }
});
