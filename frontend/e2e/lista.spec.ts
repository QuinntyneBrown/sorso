import { expect, test } from './guard';
import { Site } from './pages/site.page';

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';
const fizz = 'foodbasics-irresistible-sparkling-6x1l-444';
const metroFizz = 'metro-irresistible-sparkling-6x1l-549';
const shelf = 'nofrills-shelf-spring-24x500-298';
const unsized = 'nofrills-perrier-699';

// Traces to: L2-026.8
test('ticket savings separate still and sparkling at 360px', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.openTicket([metro, shelf, food, metroFizz, fizz, unsized]);
  await expect(site.ticketStubs).toHaveCount(2, { timeout: 1700 });
  for (const [i, kind, amount] of [[0, 'still', '$2.70'], [1, 'sparkling', '$2.10']] as const) {
    await expect(site.ticketStubs.nth(i)).toContainText(`24 × 500 mL of ${kind} water`);
    await expect(site.ticketStubs.nth(i)).toContainText(amount);
  }
  await expect(site.ticketLows).toHaveCount(2);
  await site.unit('24-pack').press('Space');
  await expect(site.ticketStubs.first()).toContainText('$2.70');
  expect(await site.overflow()).toBeLessThanOrEqual(0);
});

// Traces to: L2-026.8 (part)
test('a ticket with one of each kind has no saving from shelves or missing sizes', async ({ page }) => {
  const site = new Site(page);
  await site.openTicket([food, fizz, shelf, unsized]);
  await expect(site.ticketStore).toHaveCount(4);
  await expect(site.ticketStubs).toHaveCount(0, { timeout: 1500 });
  await expect(site.ticketLows).toHaveCount(0);
});

// Traces to: L2-026.8 (part)
test('a ticket tie reports zero and marks both equal flyers', async ({ page }) => {
  const site = new Site(page);
  await site.openTicket(['nofrills-pc-sparkling-12x355-575', 'rcss-pc-sparkling-12x355-575']);
  await expect(site.ticketStubs).toContainText('Same price for 24 × 500 mL of sparkling water', { timeout: 1700 });
  await expect(site.ticketStubs).toContainText('$0.00');
  await expect(site.ticketLows).toHaveCount(2);
});

// Traces to: L2-026.4, L2-026.8 (part)
test('lapsed ticket lines state the warning visibly beside the expired and stale dates', async ({ page }) => {
  const site = new Site(page);
  await site.openTicket([food, shelf], '2027-01-01T12:00:00-05:00');
  await expect(site.ticketLines).toHaveCount(2);
  await expect(site.ticketLines.first()).toContainText('Expired Dec 30');
  await expect(site.ticketLines.last()).toContainText('Stale — checked Dec 24, 2026');
  for (const index of [0, 1]) {
    const warning = site.ticketWarning(index);
    await expect(warning).toBeVisible();
    const box = await warning.boundingBox();
    expect(box?.height).toBeGreaterThan(10);
    expect(box?.width).toBeGreaterThan(50);
  }
  await expect(site.ticketStubs).toHaveCount(0);
});

// Traces to: L2-026.1 (part), L2-026.8 (part), L2-035.5 (part)
test('a saved best buy carries both shelf checks outside the ticket saving', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.openTicket([food, metro]);
  await expect(site.shelfAlternatives).toHaveCount(2, { timeout: 1600 });
  await site.unit('500 mL').press('Space');
  for (const [index, store, amount] of [[0, 'No Frills', '$2.98'], [1, 'Real Canadian Superstore', '$3.29']] as const) {
    const note = site.shelfAlternatives.nth(index);
    await expect(note).toContainText(store);
    await expect(note).toContainText(`Listed ${amount} for 24 × 500 mL`);
    await expect(note).toContainText('Shelf price, confirm in store.');
    await expect(note).toContainText('This store may charge a different price.');
    await expect(note).toContainText('Checked on Dec 24, 2026');
    await expect(site.shelfSource(index)).toHaveAccessibleName(new RegExp(store));
    await expect(site.shelfSource(index)).toHaveAttribute('href', 'https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
  }
  await expect(site.ticketLines).toHaveCount(2);
  await expect(site.ticketStubs).toContainText('$2.70');
  expect(await site.overflow()).toBeLessThanOrEqual(0);
  await site.removeTicketLine.first().press('Enter');
  await expect(site.shelfAlternatives).toHaveCount(0);
});

// Traces to: L2-026.2, L2-026.3
test('three keyboard saves keep their order through reload, removal and Undo', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  for (const [rank, id] of [[1, metro], [0, food], [2, fizz]] as const) {
    await site.moreForRank(rank).press('Enter');
    await site.rowSave(id).press('Enter');
    await expect(site.rowSave(id)).toHaveAccessibleName(/^Saved to/);
  }
  await page.goto('/lista');
  await expect(site.ticketLines).toHaveCount(3);
  await page.reload();
  await expect(site.ticketLines).toHaveCount(3);
  expect(await site.ticketIds()).toEqual([metro, food, fizz]);
  await site.removeTicketLine.nth(1).press('Enter');
  await expect(site.ticketUndo).toBeFocused();
  expect(await site.ticketIds()).toEqual([metro, fizz]);
  await site.ticketUndo.press('Enter');
  await expect(site.ticketLines).toHaveCount(3);
  expect(await site.ticketIds()).toEqual([metro, food, fizz]);
  await expect(site.removeTicketLine.nth(1)).toBeFocused();
  await site.removeTicketLine.nth(1).press('Enter');
  await expect(site.ticketLines).toHaveCount(2);
  await site.removeTicketLine.first().press('Enter');
  await expect(site.ticketLines).toHaveCount(1);
  await site.ticketUndo.press('Enter');
  await expect(site.ticketLines).toHaveCount(2);
  expect(await site.ticketIds()).toEqual([metro, fizz]);
  await expect(site.ticketUndo).toHaveCount(0);
});

// Traces to: L2-026.5, L2-035.1 (part)
test('a missing saved offer holds its place until removed', async ({ page }) => {
  const site = new Site(page);
  await site.openTicket([food, metro, fizz]);
  await expect(site.ticketStore).toHaveCount(3);
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((offer: { id: string }) => offer.id !== metro);
    await route.fulfill({ json });
  });
  await page.reload();
  await expect(site.ticketLines.nth(1)).toContainText('No longer listed', { timeout: 1600 });
  expect(await site.ticketIds()).toEqual([food, metro, fizz]);
  await expect(site.ticketLines.nth(1)).not.toContainText('$');
  await expect(site.ticketStubs).toHaveCount(0);
  await site.removeUnlisted.press('Enter');
  await expect(site.ticketLines).toHaveCount(2);
  await page.reload();
  await expect(site.ticketLines).toHaveCount(2);
  expect(await site.ticketIds()).toEqual([food, fizz]);
});

// Traces to: L2-026.6
test('the thirtieth saved offer fills the ticket without displacing an earlier one', async ({ page }) => {
  const site = new Site(page);
  const entries = [metro, ...Array.from({ length: 28 }, (_, index) => `retired-${index}`)];
  await site.openTicket(entries);
  await expect(site.ticketLines).toHaveCount(29);
  await page.goto('/');
  await site.saveBest.press('Enter');
  await expect(site.saveBest).toHaveAccessibleName(/^Saved to/);
  const full = await site.savedTicket();
  expect(full.map(line => line.id)).toEqual([...entries, food]);
  await site.moreForRank(2).press('Enter');
  await site.rowSave(fizz).press('Enter');
  await expect(site.alert).toHaveText('La Mia Lista holds 30 offers. Remove one first.', { timeout: 1600 });
  await expect(site.rowSave(fizz)).toHaveAccessibleName(/^Add to/);
  expect(await site.savedTicket()).toEqual(full);
  await page.goto('/lista');
  await expect(site.ticketLines).toHaveCount(30);
  expect(await site.ticketIds()).toEqual([...entries, food]);
});

// Traces to: L2-026.1, L2-026.7, L2-047.4 (part)
test('a blank ticket leads to the board and saving the same offer twice adds one line', async ({ page }) => {
  const site = new Site(page);
  await site.open('/lista');
  await expect(site.emptyTicket).toContainText('Your ticket is blank', { timeout: 1550 });
  await expect(site.emptyTicket).toContainText('Add to La Mia Lista');
  await expect(site.browseFromTicket).toHaveAttribute('href', '/#leaderboard');
  await site.browseFromTicket.press('Enter');
  await expect(page).toHaveURL(/\/#leaderboard$/);
  await expect(site.resultsHeading).toBeFocused();
  await site.moreForRank(0).press('Enter');
  await site.rowSave(food).press('Enter');
  await expect(site.addedToTicket).toHaveCount(1);
  await expect(site.rowSave(food)).toHaveAccessibleName(/^Saved to La Mia Lista/);
  const first = await site.savedTicket();
  expect(first.map(line => line.id)).toEqual([food]);
  await site.rowSave(food).press('Enter');
  await expect(site.alreadyOnTicket).toHaveCount(1);
  await expect(site.addedToTicket).toHaveCount(1);
  expect(await site.savedTicket()).toEqual(first);
  await page.goto('/lista');
  await expect(site.ticketLines).toHaveCount(1);
  await expect(site.ticketStore).toHaveText('Food Basics & Pharmacy');
});
