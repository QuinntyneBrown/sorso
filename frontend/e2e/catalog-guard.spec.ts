import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { expect, test } from './guard';
import { Site } from './pages/site.page';

/** Serves the fixture catalog with one change made to it. */
async function serveChanged(page: Page, change: (catalog: any) => void) {
  await page.route('**/data/catalog.*.json', async (route) => {
    const catalog = await (await route.fetch()).json();
    change(catalog);
    await route.fulfill({ json: catalog });
  });
}

const winner = (catalog: any) => catalog.offers.find((offer: any) => offer.id === 'foodbasics-selection-spring-24x500-329');
/** A record that would win everything at one cent, broken in one way. */
const bargain = (catalog: any, id: string, broken: object) => ({ ...winner(catalog), id, price: 0.01, ...broken });

// Traces to: L2-045.1
test('one invalid offer is left out, the others show and a notice says so', async ({ page }) => {
  const site = new Site(page);
  await serveChanged(page, (catalog) => catalog.offers.push(bargain(catalog, 'no-name', { productName: '' })));
  await site.open();
  await expect(site.rejectedNotice).toHaveText('1 offer could not be shown');
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  await expect(site.heroPrice).toHaveText('$0.27');
});

// Traces to: L2-045.1, L2-045.2, L2-045.3
test('an excluded record changes no best buy, usual price, score, rank or count', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  const sound = await site.homeFigures();
  await expect(site.rejectedNotice).toHaveCount(0);

  await serveChanged(page, (catalog) =>
    catalog.offers.push(
      bargain(catalog, 'no-store', { storeId: 'nowhere' }),
      bargain(catalog, 'no-window', { window: null }),
      bargain(catalog, 'unknown-check', { verification: 'rumour' }),
      bargain(catalog, 'sized-unsized', { basis: 'unsized' }),
      bargain(catalog, winner(catalog).id, {}),
    ),
  );
  await page.reload();
  await expect(site.rejectedNotice).toHaveText('5 offers could not be shown');
  expect(await site.homeFigures()).toEqual(sound);
});

// Traces to: L2-038.1
test('the built page asks for the catalog named after its bytes', async ({ page }) => {
  const data = path.join(__dirname, '../../dist/data');
  const [name] = readdirSync(data).filter((file) => /^catalog\..*\.json$/.test(file));
  expect(name).toBe(`catalog.${createHash('sha256').update(readFileSync(path.join(data, name))).digest('hex').slice(0, 8)}.json`);
  const asked: string[] = [];
  page.on('request', (request) => asked.push(new URL(request.url()).pathname));
  const site = new Site(page);
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  await expect(site.catalogPreload).toHaveAttribute('href', `data/${name}`);
  expect([...new Set(asked.filter((file) => file.startsWith('/data/')))]).toEqual([`/data/${name}`]);
});

// Traces to: L2-038.2
test('a catalog of a higher minor version works', async ({ page }) => {
  const site = new Site(page);
  await serveChanged(page, (catalog) => {
    catalog.metadata.schemaVersion = '1.99';
    catalog.offers.forEach((offer: any) => (offer.addedLater = true));
  });
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  await expect(site.rejectedNotice).toHaveCount(0);
});

// Traces to: L2-038.3
test('a catalog of another major version shows the load failure and no offer', async ({ page, guard }) => {
  guard.allow(/^console warning: sorso: the price catalog did not load \(unsupported schema version\)/);
  const site = new Site(page);
  await serveChanged(page, (catalog) => (catalog.metadata.schemaVersion = '2.0'));
  await site.open();
  await expect(site.heading).toHaveText('The prices moved on');
  await expect(site.heroPrice).toHaveCount(0);
  await expect(site.rankedRows).toHaveCount(0);
  await expect(site.unrankedRows).toHaveCount(0);
});

// Traces to: L2-056.1
test('catalog markup appears literally in the winner, row and card', async ({ page }) => {
  const site = new Site(page);
  const label = '<strong data-fixture-label>Water & ice</strong>';
  const id = 'foodbasics-selection-spring-24x500-329';
  await serveChanged(page, catalog => { winner(catalog).productName = label; });
  await site.open();
  await expect(site.heroProduct).toHaveText(label);
  await expect(site.offerRow(id)).toContainText(label);
  await expect(site.catalogMarkup).toHaveCount(0);
  await site.heroCard.press('Enter');
  await expect(page).toHaveURL('/deal/' + id);
  await expect(site.dealCard).toContainText(label);
  await expect(site.catalogMarkup).toHaveCount(0);
});

// Traces to: L2-056.4
test('non-HTTPS catalog sources leave the check date and no outbound link', async ({ page }) => {
  const site = new Site(page);
  await serveChanged(page, catalog => {
    const offer = winner(catalog);
    offer.sourceUrl = 'http://example.test/price';
    catalog.stores.find((store: { id: string }) => store.id === offer.storeId).sourceUrls = ['ftp://example.test/store'];
  });
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  await expect(site.hero).toContainText('No source link');
  await expect(site.heroSource).toHaveCount(0);
  await page.goto('/store/foodbasics-hurontario');
  await expect(site.dialog).toHaveAccessibleName('Food Basics & Pharmacy');
  await expect(site.dossierSources).toHaveCount(0);
  await page.goto('/chat');
  await site.ask("Where's the cheapest still water?");
  await expect(site.chatOffers).toHaveCount(1);
  await expect(site.chatCardEvidence).toHaveCount(0);
  await expect(site.chatOffers).toContainText('Checked on Dec 27, 2026. No source link');
  expect((await site.outboundLinks()).every(link => !link.href.includes('example.test'))).toBe(true);
});


// Traces to: L2-045.1, L2-045.2
test('invalid record notices appear once on direct routes and reveal no rejected details', async ({ page }) => {
  const site = new Site(page);
  await serveChanged(page, catalog => catalog.offers.push(
    bargain(catalog, 'invalid-offer-marker', { productName: 'Rejected marker', storeId: 'missing-store-marker' }),
  ));
  await site.open('/deal/foodbasics-selection-spring-24x500-329');
  for (const path of ['', '/lista', '/compare', '/guide', '/chat', '/']) {
    if (path) await page.goto(path);
    await expect(site.noticeItems).toHaveCount(1, { timeout: 1800 });
    await expect(site.rejectedNotice).toHaveText('1 offer could not be shown');
    await expect(site.notices).toContainText('An incomplete record is left out of every count.');
    await expect(site.body).not.toContainText(/missing-store-marker|Rejected marker|invalid-offer-marker/);
    await expect(site.noticeActions).toHaveAccessibleName('Dismiss notice: 1 offer could not be shown.');
    await site.noticeActions.press('Enter');
    await expect(site.notices).toHaveCount(0);
  }
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
});
