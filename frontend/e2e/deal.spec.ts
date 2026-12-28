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

// Traces to: L2-027.6, L2-035.5 (part)
test('the card displays the lower and matching shelves with proof, never as firm store prices', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.captureShares();
  await site.open(`/deal/${food}`);
  await expect(site.shelfAlternatives).toHaveCount(2, { timeout: 1650 });
  await expect(site.shelfAlternatives.first()).toContainText("Vito's No Frills may be lower. Listed $2.98");
  await expect(site.shelfAlternatives.last()).toContainText('Real Canadian Superstore may match it. Listed $3.29');
  for (const index of [0, 1]) {
    await expect(site.shelfAlternatives.nth(index)).toContainText('This store may charge a different price.');
    await expect(site.shelfAlternatives.nth(index)).toContainText('Checked on Dec 24, 2026');
    await expect(site.shelfSource(index)).toHaveAttribute('href', 'https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
  }
  expect(await site.overflow()).toBeLessThanOrEqual(0);
  await page.goto(`/deal/${shelf}`);
  await expect(site.dealCard).toContainText('Shelf price, confirm in store');
  await expect(site.dealCard).toContainText('This store may charge a different price.');
  await expect(site.shelfAlternatives).toHaveCount(0);
  await site.shareDeal.press('Enter');
  expect((await site.sharedDeals())[0].text).toContain('confirm in store');
});

// Traces to: L2-027.8, L2-026.1 (part)
test('saving from the card adds the displayed deal once and keeps its saved state', async ({ page }) => {
  const site = new Site(page);
  await site.open(`/deal/${metro}`);
  await expect(site.saveDeal).toHaveAccessibleName(/Add to .*Eska Spring Water at Metro/, { timeout: 1600 });
  await site.saveDeal.press('Enter');
  await expect(site.addedToTicket).toHaveCount(1);
  await expect(site.saveDeal).toHaveAccessibleName(/^Saved to/);
  await page.reload();
  await expect(site.saveDeal).toHaveAccessibleName(/^Saved to/);
  await site.saveDeal.press('Enter');
  await expect(site.alreadyOnTicket).toHaveCount(1);
  await page.goto('/lista');
  await expect(site.ticketLines).toHaveCount(1);
  expect(await site.ticketIds()).toEqual([metro]);
});

// Traces to: L2-027.9, L2-024.1 (part), L2-024.2 (part)
test('comparison from each card preserves the order and enforces the shared limit', async ({ page }) => {
  const site = new Site(page);
  await site.open(`/deal/${food}`);
  await expect(site.compareDeal).toHaveAccessibleName(/Selection Spring Water at Food Basics/, { timeout: 1550 });
  const ids = [food, metro, shelf];
  for (const id of ids) {
    if (id !== food) await page.goto(`/deal/${id}`);
    await expect(site.compareDeal).toHaveAttribute('aria-pressed', 'false');
    await site.compareDeal.press('Enter');
    await expect(site.compareDeal).toHaveAttribute('aria-pressed', 'true');
  }
  await page.goto('/deal/foodbasics-irresistible-sparkling-6x1l-444');
  await site.compareDeal.press('Enter');
  await expect(site.alert).toContainText('You can compare three offers.');
  await expect(site.compareDeal).toHaveAttribute('aria-pressed', 'false');
  expect(await site.savedComparison()).toEqual(ids);
  await page.goto(`/deal/${shelf}`);
  await expect(site.compareDeal).toHaveAttribute('aria-pressed', 'true');
  await site.compareDeal.press('Enter');
  await expect(site.compareDeal).toHaveAttribute('aria-pressed', 'false');
  await page.goto('/compare');
  await expect(site.comparisonProducts).toHaveCount(2);
  expect(await site.comparisonIds()).toEqual([food, metro]);
});

// Traces to: L2-027.10
test('direct copy keeps the share text and URL without opening a share sheet', async ({ page }) => {
  const site = new Site(page);
  await site.captureShares();
  await site.captureClipboard('deny-second');
  await site.open(`/deal/${food}?from=sample#saved`);
  await expect(site.copyDeal).toBeVisible({ timeout: 1600 });
  await site.copyDeal.press('Enter');
  await expect(site.copiedNotice).toHaveCount(1);
  expect(await site.sharedDeals()).toEqual([]);
  await site.shareDeal.press('Enter');
  const [shared] = await site.sharedDeals();
  expect(await site.copiedDeals()).toEqual([`${shared.text} ${shared.url}`]);
  expect(shared.url).toBe(new URL(`/deal/${food}`, page.url()).href);
  await site.copyDeal.press('Enter');
  await expect(site.manualDealText).toBeFocused();
  await expect(site.manualDealText).toHaveValue(`${shared.text} ${shared.url}`);
  expect(await site.selectionMatchesDeal()).toBe(true);
  await site.manualDealText.press('Escape');
  await expect(site.copyDeal).toBeFocused();
  expect(await site.sharedDeals()).toEqual([shared]);
  expect(await site.copiedDeals()).toEqual([`${shared.text} ${shared.url}`]);
});

// Traces to: L2-027.10 (part)
test('direct copy selects the whole message if denied and restores focus on Escape', async ({ page }) => {
  const site = new Site(page);
  await site.captureShares();
  await site.captureClipboard('denied');
  await site.open(`/deal/${metro}`);
  await expect(site.copyDeal).toBeVisible({ timeout: 1600 });
  await site.copyDeal.press('Enter');
  await expect(site.manualDealText).toBeFocused();
  await expect(site.manualDealText).toHaveValue(/Eska Spring Water.*\/deal\/metro-eska/);
  expect(await site.selectionMatchesDeal()).toBe(true);
  await site.manualDealText.press('Escape');
  await expect(site.copyDeal).toBeFocused();
  expect(await site.sharedDeals()).toEqual([]);
  await expect(site.copiedNotice).toHaveCount(0);
});

// Traces to: L2-027.1
test('the native share sheet receives only the named card, clean URL and selected unit', async ({ page }) => {
  const site = new Site(page);
  await site.captureShares();
  await site.captureClipboard();
  await site.open(`/deal/${metro}?from=private#saved`);
  await site.unit('500 mL').press('Space');
  await expect(site.dealPrice).toContainText('$0.25');
  await site.shareDeal.press('Enter');
  expect(await site.sharedDeals()).toEqual([{
    title: 'Eska Spring Water at Metro',
    text: 'Eska Spring Water at Metro: $0.25/500 mL. Valid Dec 24, 2026 to Dec 30, 2026. Checked on Dec 27, 2026. ' +
      'https://www.flyerdeals.ca/stores/metro/specials/eska-spring-water-offer-73529641/',
    url: new URL(`/deal/${metro}`, page.url()).href,
  }]);
  expect(await site.copiedDeals()).toEqual([]);
});

// Traces to: L2-027.4
test('cancelling the native share sheet stays quiet and never copies the message', async ({ page }) => {
  const site = new Site(page);
  await site.captureShares('cancelled');
  await site.captureClipboard();
  await site.open(`/deal/${food}`);
  await site.shareDeal.press('Enter');
  expect(await site.sharedDeals()).toHaveLength(1);
  expect(await site.copiedDeals()).toEqual([]);
  await expect(site.dialog).toHaveCount(0);
  await expect(site.toast).toHaveCount(0);
  await expect(site.alert).toHaveCount(0);
  await expect(site.shareDeal).toBeFocused();
});

for (const reason of ['absent', 'failed'] as const) {
  // Traces to: L2-027.2
  test(`when ${reason}, share falls back to one clipboard write and an announcement`, async ({ page }) => {
    const site = new Site(page);
    if (reason === 'absent') await site.disableSharing();
    else await site.captureShares('failed');
    await site.captureClipboard();
    await site.open(`/deal/${metro}?from=private`);
    await site.shareDeal.press('Enter');
    await expect(site.copiedNotice).toHaveCount(1);
    const copies = await site.copiedDeals();
    expect(copies).toHaveLength(1);
    expect(copies[0]).toContain('Eska Spring Water at Metro: $0.50/L.');
    expect(copies[0].endsWith(new URL(`/deal/${metro}`, page.url()).href)).toBe(true);
    expect(copies[0]).not.toContain('private');
    await expect(site.dialog).toHaveCount(0);
  });
}

// Traces to: L2-027.3
test('share falls back to selected text and returns focus when the clipboard is absent', async ({ page }) => {
  const site = new Site(page);
  await site.disableSharing();
  await site.captureClipboard('absent');
  await site.open(`/deal/${food}`);
  await site.shareDeal.press('Enter');
  await expect(site.manualDealText).toBeFocused({ timeout: 1800 });
  expect(await site.selectionMatchesDeal()).toBe(true);
  const text = await site.manualDealText.inputValue();
  expect(text).toContain('Selection Spring Water at Food Basics & Pharmacy');
  expect(text).toContain('confirm in store');
  expect(text.endsWith(page.url())).toBe(true);
  await expect(site.copiedNotice).toHaveCount(0);
  await site.manualDealText.press('Escape');
  await expect(site.shareDeal).toBeFocused();
});

// Traces to: L2-027.5
test('old deal cards show when the flyer ended or the shelf was checked', async ({ page }) => {
  const site = new Site(page);
  await site.open(`/deal/${food}`, '2027-01-01T12:00:00-05:00');
  await expect(site.dealWarning).toContainText('This deal has expired.', { timeout: 1650 });
  await expect(site.dealWarning).toContainText('It ended on Dec 30, 2026.');
  await expect(site.shelfAlternatives).toHaveCount(0);
  await page.goto(`/deal/${shelf}`);
  await expect(site.dealWarning).toContainText('This price is stale.');
  await expect(site.dealWarning).toContainText('It was last checked on Dec 24, 2026.');
});

// Traces to: L2-027.7, L2-056.2 (part), L2-047.6 (part)
test('an unknown deal card links to the current leaderboard and cannot be shared', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(/^console error: Failed to load resource: .*status of 404 .*\/deal\/unknown\)$/);
  const response = page.waitForResponse(res => res.request().isNavigationRequest() && res.url().endsWith('/deal/unknown'));
  await site.open('/deal/unknown');
  expect((await response).status()).toBe(404);
  const initialDocument = await page.evaluateHandle(() => document);
  await expect(site.title('Offer not found')).toBeVisible();
  await expect(page).toHaveTitle('Offer not found · sorso', { timeout: 1600 });
  await expect(site.title('Offer not found')).toBeFocused();
  await expect(site.shareDeal).toHaveCount(0);
  await expect(site.currentOffers).toHaveAttribute('href', '/#leaderboard');
  await site.currentOffers.press('Enter');
  await expect(page).toHaveURL(/\/#leaderboard$/);
  await expect(site.rankedRows.first()).toBeVisible();
  await expect(site.resultsHeading).toBeFocused();
  await expect(page).toHaveTitle('Best Buy of the Week · sorso');
  await page.goBack();
  await expect(page).toHaveURL('/deal/unknown');
  await expect(page).toHaveTitle('Offer not found · sorso');
  await expect(site.title('Offer not found')).toBeFocused();
  expect(await initialDocument.evaluate(previous => previous === document)).toBe(true);
});

// Traces to: L2-027.1 (part), L2-027.5 (part)
test('reopening the shared URL shows the same offer with its new expiry status', async ({ page }) => {
  const site = new Site(page);
  await site.captureShares();
  await site.open(`/deal/${food}?visitor=private#list`);
  await expect(site.dealWarning).toHaveCount(0);
  await site.shareDeal.press('Enter');
  const [{ url, text }] = await site.sharedDeals();
  expect(url).toBe(new URL(`/deal/${food}`, page.url()).href);
  expect(text).toContain('Valid Dec 24, 2026 to Dec 30, 2026');
  expect(text).not.toContain('private');
  await page.goto('/');
  await page.clock.fastForward(4 * 86_400_000);
  await page.goto(url!);
  await expect(site.dealCard).toContainText('Selection Spring Water');
  await expect(site.dealWarning).toContainText('This deal has expired.');
  await expect(site.dealWarning).toContainText('Dec 30, 2026');
  await expect(site.shelfAlternatives).toHaveCount(0);
});


// Traces to: L2-035.5
test('the lower shelf observation follows one best buy through five views', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.shelfTip).toContainText('No Frills lists 24 × 500 mL at $2.98');
  await site.saveBest.click();
  await expect(site.saveBest).toHaveAccessibleName(/^Saved to/);
  await page.goto('/compare');
  await expect(site.suggestion(food)).toBeVisible();
  await expect(site.suggestionItem(shelf)).toContainText('No Frills');
  await expect(site.suggestionItem(shelf)).toContainText('Listed $2.98 for 24 × 500 mL');

  for (const path of ['/lista', '/deal/' + food, '/chat']) {
    await page.goto(path);
    if (path === '/chat') await site.ask("Where's the cheapest still water?");
    const lower = site.shelfAlternatives.first();
    await expect(lower).toContainText('No Frills may be lower');
    await expect(lower).toContainText('Listed $2.98 for 24 × 500 mL');
    await expect(lower).toContainText('confirm in store');
    await expect(lower).toContainText('This store may charge a different price.');
    await expect(lower).toContainText('Checked on Dec 24, 2026');
    await expect(site.shelfSource(0)).toHaveAttribute('href', 'https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
  }
});

// Traces to: L2-005.4 (part), L2-026.1 (part), L2-027.6 (part), L2-029.1 (part)
test('regional cards retain the label in proof, copied text and the saved ticket', async ({ page }) => {
  const site = new Site(page);
  const name = 'Metro (Outside Mississauga)';
  await site.markRegional('metro-iona');
  await site.captureClipboard();
  await site.open('/deal/' + metro);
  await expect(site.heading).toHaveText(name, { timeout: 1500 });
  await site.dealProof.press('Enter');
  await expect(site.dialog).toContainText('Eska Spring Water, ' + name);
  await page.keyboard.press('Escape');
  await expect(site.dealProof).toBeFocused();
  await site.copyDeal.press('Enter');
  await expect(site.copiedNotice).toBeVisible();
  expect((await site.copiedDeals())[0]).toContain(name);
  await site.saveDeal.press('Enter');
  await expect(site.saveDeal).toHaveAccessibleName(/^Saved to/);
  await site.listaLink.click();
  await expect(site.ticketStore).toHaveText(name);
});
