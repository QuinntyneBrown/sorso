import { expect, test } from './guard';
import { Site } from './pages/site.page';
import fixture from './fixtures/catalog.source.json';

const flyer = 'foodbasics-selection-spring-24x500-329';

// Traces to: L2-029.1 (part), L2-029.2
test('the flyer receipt shows the advertised pack and calculation at either width', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    await site.unit('500 mL').click();
    await site.heroProof.press('Enter');
    await expect(site.dialog).toHaveAccessibleName('Where this price came from');
    await expect(site.receiptPrice).toHaveText('$3.29', { timeout: 1500 });
    await expect(site.receipt).toContainText('for 24 × 500 mL');
    await expect(site.receiptSteps).toHaveCount(3);
    await expect(site.receiptSteps.first()).toContainText('$3.29 for 24 × 500 mL');
    await expect(site.receiptSteps.first()).toContainText('Ends Dec 30');
    await expect(site.receiptSteps.nth(1)).toContainText('$3.29 ÷ 12 L = $0.27 per L');
    await expect(site.receiptSteps.last()).toContainText('Checked on Dec 27, 2026');
    await expect(site.receiptSteps.last()).toContainText('flyerdeals.ca');
    await expect(site.receiptSource).toHaveAttribute('href', fixture.offers.find(o => o.id === flyer)!.sourceUrl!);
    await expect(site.closeDialog).toBeFocused();
    await expect(site.receiptSource).toBeInViewport({ ratio: 1 });
    expect(await site.receiptOverflow).toBe(0);
    await page.keyboard.press('Escape');
    await expect(site.heroProof).toBeFocused();
    await expect(site.dialog).toHaveCount(0);
  }
});

const shelf = 'nofrills-shelf-spring-24x500-298';
const unsized = 'foodbasics-sanpellegrino-perrier-899';
const range = 'rcss-perrier-750';

// Traces to: L2-029.2, L2-029.3
test('chain, unsized and range receipts keep their own qualifications and amounts', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.showAllRanked.click();
  await site.showAllUnranked.click();
  await site.rowProof(shelf).press('Enter');
  await expect(site.shelfDisclosure).toContainText('Confirm it in store.', { timeout: 1600 });
  await expect(site.shelfDisclosure).toContainText('It is not scored.');
  await expect(site.receiptPrice).toHaveText('$2.98');
  await expect(site.receiptSteps.first()).toContainText('Listed online for the chain');
  await expect(site.receiptSteps.first()).toContainText(fixture.offers.find(o => o.id === shelf)!.caveat!);
  await expect(site.receiptSteps.nth(1)).toContainText('$2.98 ÷ 12 L = $0.25 per L');
  await expect(site.receiptSteps.last()).toContainText('Checked on Dec 24, 2026');
  await site.closeDialog.press('Enter');
  await expect(site.rowProof(shelf)).toBeFocused();
  await expect(site.dialog).toHaveCount(0);

  await site.rowProof(unsized).press('Enter');
  await expect(site.receiptPrice).toHaveText('$8.99');
  await expect(site.receipt).toContainText('for a pack, size not given');
  await expect(site.receiptSteps.nth(1)).toContainText('The listing gives no pack size');
  await expect(site.receipt).not.toContainText('÷');
  await expect(site.receipt).not.toContainText('per L');
  await expect(site.shelfDisclosure).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(site.dialog).toHaveCount(0);

  await site.rowProof(range).press('Enter');
  await expect(site.receiptSteps.first()).toContainText('The pack holds 2.64 to 3 L. We price it by the smaller one.');
  await expect(site.receiptSteps.nth(1)).toContainText('$7.50 ÷ 2.64 L = $2.84 per L');
});

// Traces to: L2-029.1 (part), L2-029.4
test('each receipt opens exactly its protected source in a new tab', async ({ page, context, guard }) => {
  const site = new Site(page);
  await site.open();
  await site.showAllRanked.click();
  await site.showAllUnranked.click();
  for (const id of [flyer, shelf, unsized, range]) {
    const offer = fixture.offers.find(o => o.id === id)!;
    const url = offer.sourceUrl!;
    await site.rowProof(id).press('Enter');
    await expect(site.receiptSource).toHaveAttribute('href', url, { timeout: 1600 });
    await expect(site.receiptSource).toHaveAccessibleName(new RegExp('^Open the source for ' + RegExp.escape(offer.productName) + ' at '));
    await expect(site.receiptSource).toHaveAttribute('target', '_blank');
    await expect(site.receiptSource).toHaveAttribute('rel', 'noopener noreferrer');
    guard.allow(new RegExp('^request: GET ' + RegExp.escape(url) + '$'));
    await context.route(candidate => candidate.href === url, route =>
      route.fulfill({ contentType: 'text/html', body: '<title>Local listing</title>' }), { times: 1 });
    const opened = context.waitForEvent('page');
    await site.receiptSource.click();
    const tab = await opened;
    await expect(tab).toHaveTitle('Local listing');
    expect(tab.url()).toBe(url);
    expect(await tab.evaluate(() => [window.opener === null, document.referrer])).toEqual([true, '']);
    await tab.close();
    await page.keyboard.press('Escape');
    await expect(site.rowProof(id)).toBeFocused();
    await expect(site.dialog).toHaveCount(0);
  }
  expect(await guard.problems()).toEqual([]);
});

// Traces to: L2-029.2, L2-029.4, L2-056.4
test('an unusable source keeps the receipt date and offers no outbound link', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.offers.find((o: { id: string }) => o.id === flyer).sourceUrl = 'http://example.test/price';
    await route.fulfill({ json });
  });
  await site.open();
  await site.heroProof.press('Enter');
  await expect(site.receiptSteps.last()).toContainText('Checked on Dec 27, 2026');
  await expect(site.receiptSteps.last()).toContainText('No source link is recorded.');
  await expect(site.receiptLinks).toHaveCount(0);
});

// Traces to: L2-029.1, L2-029.4, L2-025.1 (part), L2-027.6 (part)
test('a dated source stays with its offer through comparison, row, dossier, card and ticket', async ({ page }) => {
  const site = new Site(page);
  const sparkling = 'foodbasics-irresistible-sparkling-6x1l-444';
  const ids = [flyer, sparkling];
  const lookup = (id: string) => fixture.offers.find(o => o.id === id)!;
  const listing = async (link: ReturnType<Site['comparedSource']>, id: string) => {
    const offer = lookup(id);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', offer.sourceUrl!, { timeout: 1500 });
    await expect(link).toHaveAccessibleName('Source for ' + offer.productName + ' at Food Basics & Pharmacy');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  };
  await site.openComparison(ids);
  expect(lookup(flyer).sourceUrl).not.toBe(lookup(sparkling).sourceUrl);
  for (const id of ids) {
    await listing(site.comparedSource(id), id);
    await expect(site.comparedFact('proof', id)).toContainText('Checked on Dec 27, 2026');
  }
  await page.goto('/');
  for (const id of ids) {
    await listing(site.rowListing(id), id);
    await expect(site.offerRow(id)).toContainText('Checked Dec 27');
  }
  await site.offerStore(sparkling).press('Enter');
  for (const id of ids) {
    await listing(site.dossierOfferSource(id), id);
    await expect(site.dossierOffer(id)).toContainText('Checked on Dec 27, 2026');
  }
  await site.dossierDeal(sparkling).click();
  await listing(site.dealSource(lookup(sparkling).productName + ' at Food Basics & Pharmacy'), sparkling);
  await expect(site.dealCard).toContainText('Dec 27, 2026');
  await site.saveDeal.press('Enter');
  await expect(site.saveDeal).toHaveAccessibleName(/^Saved to/);
  await site.listaLink.click();
  await listing(site.ticketSource(0), sparkling);
  await expect(site.ticketLines.first()).toContainText('Checked on Dec 27, 2026');
});
