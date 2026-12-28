import { expect, test } from './guard';
import { Site } from './pages/site.page';

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';
const fizz = 'foodbasics-irresistible-sparkling-6x1l-444';

// Traces to: L2-024.1, L2-024.2, L2-024.5 (part)
test('a fourth comparison is refused without disturbing the chosen three', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  const ids = [metro, food, fizz];
  const fourth = 'metro-irresistible-sparkling-6x1l-549';
  for (const [rank, id] of [[1, metro], [0, food], [2, fizz], [3, fourth]] as const) {
    await site.moreForRank(rank).press('Enter');
    await site.rowCompare(id).press('Enter');
  }
  await expect(site.alert).toHaveText('You can compare three offers. Remove one first.', { timeout: 1500 });
  await expect(site.rowCompare(fourth)).toHaveAttribute('aria-pressed', 'false');
  expect(await site.savedComparison()).toEqual(ids);
  await page.goto('/compare');
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.comparisonIds()).toEqual(ids);
});

// Traces to: L2-024.4 (part), L2-064.2 (part)
test('removing the middle comparison keeps focus and Undo restores its place', async ({ page }) => {
  const site = new Site(page);
  await site.compareFirstThree();
  await site.removeCompared(metro).press('Enter');
  await expect(site.removeCompared(fizz)).toBeFocused();
  expect(await site.comparisonIds()).toEqual([food, fizz]);
  await expect(site.undoComparison).toBeVisible({ timeout: 1600 });
  await page.clock.fastForward(10_000);
  await site.undoComparison.press('Enter');
  await expect(site.removeCompared(metro)).toBeFocused();
  expect(await site.comparisonIds()).toEqual([food, metro, fizz]);
  expect(await site.savedComparison()).toEqual([food, metro, fizz]);
  await expect(site.undoComparison).toHaveCount(0);
});

// Traces to: L2-024.4
test('clearing all columns and undoing restores the ordered comparison', async ({ page }) => {
  const site = new Site(page);
  await site.compareFirstThree();
  await site.clearComparison.press('Enter');
  await expect(site.emptyCompareLink).toBeFocused();
  await expect(site.comparisonProducts).toHaveCount(0);
  expect(await site.savedComparison()).toEqual([]);
  await expect(site.toast).toContainText('Comparison cleared.', { timeout: 1500 });
  await site.undoComparison.press('Enter');
  await expect(site.removeCompared(food)).toBeFocused();
  expect(await site.comparisonIds()).toEqual([food, metro, fizz]);
  expect(await site.savedComparison()).toEqual([food, metro, fizz]);
  await expect(site.undoComparison).toHaveCount(0);
});

// Traces to: L2-024.4 (part), L2-039.2 (part)
test('a new comparison edit cancels Undo locally and in a second tab', async ({ page, context }) => {
  const site = new Site(page);
  await site.compareFirstThree();
  await site.removeCompared(metro).press('Enter');
  await expect(site.undoComparison).toBeVisible();
  await site.suggestion(metro).press('Enter');
  await expect(site.undoComparison).toHaveCount(0);
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.comparisonIds()).toEqual([food, fizz, metro]);

  const other = new Site(await context.newPage());
  await other.open();
  await expect(other.compareBest).toHaveAttribute('aria-pressed', 'true');
  await site.clearComparison.press('Enter');
  await expect(site.undoComparison).toBeVisible();
  await expect(other.compareBest).toHaveAttribute('aria-pressed', 'false');
  await other.compareBest.press('Enter');
  await expect(site.comparisonProducts).toHaveCount(1);
  await expect(site.undoComparison).toHaveCount(0, { timeout: 1800 });
  await page.reload();
  await expect(site.comparisonProducts).toHaveCount(1);
  expect(await site.comparisonIds()).toEqual([food]);
});

const lower = 'nofrills-shelf-spring-24x500-298';
const equal = 'rcss-shelf-spring-24x500-329';

// Traces to: L2-024.6, L2-035.5 (part)
test('five suggestions include lower and equal shelves and skip selected offers', async ({ page }) => {
  const site = new Site(page);
  await site.open('/compare');
  await expect(site.suggestions).toHaveCount(5, { timeout: 1800 });
  expect(await site.suggestedIds()).toEqual([food, lower, equal, metro, fizz]);
  for (const id of [food, lower]) {
    await site.suggestion(id).press('Enter');
    await expect(site.suggestion(id)).toHaveCount(0);
    await expect(site.suggestions).toHaveCount(5);
  }
  expect(await site.suggestedIds()).not.toContain(food);
  await site.suggestion(equal).press('Enter');
  await expect(site.suggestions).toHaveCount(0);
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.comparisonIds()).toEqual([food, lower, equal]);
});

// Traces to: L2-024.6 (part), L2-035.2 (part), L2-035.5 (part)
test('shelf suggestions state the original pack price with their own caveat and source', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open('/compare');
  for (const [id, store, price] of [[lower, 'No Frills', '$2.98'], [equal, 'Real Canadian Superstore', '$3.29']]) {
    const note = 'Shelf price, confirm in store. Listed ' + price + ' for 24 × 500 mL.';
    await expect(site.suggestion(id)).toContainText(store);
    await expect(site.suggestionItem(id)).toContainText(note, { timeout: 1600 });
    await expect(site.suggestion(id)).toHaveAccessibleDescription(/This store may charge a different price. Checked Dec 24/);
    await expect(site.suggestionSource(id)).toHaveAttribute('href', 'https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
    await expect(site.suggestionSource(id)).toHaveAccessibleName(new RegExp(store));
  }
  await site.unit('500 mL').click();
  await expect(site.suggestion(lower)).toContainText('$0.12/500 mL');
  await expect(site.suggestionItem(lower)).toContainText('Listed $2.98 for 24 × 500 mL');
  expect(await site.overflow()).toBeLessThanOrEqual(0);
});

// Traces to: L2-024.5
test('only a retired comparison disappears after a catalog refresh', async ({ page }) => {
  const site = new Site(page);
  await site.compareFirstThree();
  await page.reload();
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.comparisonIds()).toEqual([food, metro, fizz]);

  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((offer: { id: string }) => offer.id !== metro);
    await route.fulfill({ json });
  });
  await page.reload();
  await expect(site.droppedComparison).toContainText('1 saved offer is gone.', { timeout: 1700 });
  await expect(site.comparisonProducts).toHaveCount(2);
  expect(await site.comparisonIds()).toEqual([food, fizz]);
  expect(await site.savedComparison()).toEqual([food, fizz]);
  await page.reload();
  await expect(site.comparisonProducts).toHaveCount(2);
  expect(await site.comparisonIds()).toEqual([food, fizz]);
  await expect(site.droppedComparison).toHaveCount(0);
});

// Traces to: L2-025.1 (part), L2-035.2 (part)
test('comparison columns retain the advertised pack, trip and dated source', async ({ page }) => {
  const site = new Site(page);
  await site.compareFirstThree();
  await expect(site.comparedFact('pack', food)).toHaveText('Advertised $3.29 for 24 × 500 mL', { timeout: 1500 });
  await expect(site.comparedFact('pack', metro)).toHaveText('Advertised $5.99 for 24 × 500 mL');
  await expect(site.comparedFact('pack', fizz)).toHaveText('Advertised $4.44 for 6 × 1 L');
  await site.unit('500 mL').click();
  await expect(site.comparedFact('unit', food)).toHaveText('$0.14');
  await expect(site.comparedFact('pack', food)).toHaveText('Advertised $3.29 for 24 × 500 mL');
  await expect(site.comparedFact('km', food)).toHaveText('1.77 km');
  await expect(site.comparedFact('drive', food)).toHaveText('4–6 min (estimate)');
  await expect(site.comparedFact('drive', metro)).toHaveText('6–9 min (estimate)');
  await expect(site.comparedFact('validity', food)).toHaveText('Ends Dec 30');
  await expect(site.comparedFact('proof', food)).toContainText('Checked on Dec 27, 2026');
  await expect(site.comparedSource(food)).toHaveAttribute('href', 'https://www.flyerdeals.ca/stores/food-basics/specials/selection-spring-water-offer-73528669/');
  await expect(site.comparedSource(metro)).toHaveAttribute('href', 'https://www.flyerdeals.ca/stores/metro/specials/eska-spring-water-offer-73529641/');
});

// Traces to: L2-025.9, L2-062.2 (part), L2-047.5 (part)
test('comparison water levels keep their bottle count when units change', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.compareFirstThree();
  for (const [id, litres, bottles, fill] of [
    [food, '3.65', '7.3', '85%'], [metro, '2.00', '4.0', '47%'], [fizz, '1.35', '2.7', '32%'],
  ]) {
    const vessel = site.comparisonVessel(id);
    await expect(vessel).toHaveAccessibleName(
      `One dollar buys ${litres} L, the equivalent of ${bottles} bottles of 500 mL`, { timeout: 1500 },
    );
    await expect(vessel).toContainText(bottles + ' × 500 mL');
    expect(await site.comparisonFill(id)).toBe(fill);
  }
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 740 });
    for (const id of [food, metro, fizz]) expect(await site.vesselLabelFits(id), id).toBe(true);
  }
  await site.unit('24-pack').press('Enter');
  await expect(site.comparedUnit).toContainText('Per 24 × 500 mL');
  await expect(site.comparisonVessel(food)).toContainText('7.3 × 500 mL');
  expect(await site.overflow()).toBeLessThanOrEqual(0);
});

// Traces to: L2-025.4
test('still and sparkling never get a joint winner, even alongside a second still offer', async ({ page }) => {
  const site = new Site(page);
  await site.open('/compare');
  await site.suggestion(food).press('Enter');
  await expect(site.suggestion(lower)).toBeFocused();
  await site.suggestion(fizz).press('Enter');
  await expect(site.verdict).toContainText('Still or sparkling?', { timeout: 1800 });
  expect(await site.comparisonIds()).toEqual([food, fizz]);
  await expect(site.verdict).toContainText('different drinks');
  await expect(site.verdict).not.toContainText('Take the');
  await site.suggestion(metro).press('Enter');
  await expect(site.comparisonProducts).toHaveCount(3);
  await expect(site.verdict).toContainText('Still or sparkling?');
  await expect(site.verdict).not.toContainText('Take the');
  await site.removeCompared(fizz).press('Enter');
  await expect(site.verdict).toContainText('$2.70 under Metro');
});

// Traces to: L2-025.5
test('a cheaper shelf price prompts a call before choosing between flyers', async ({ page }) => {
  const site = new Site(page);
  await site.open('/compare');
  await site.suggestion(food).press('Enter');
  await expect(site.suggestion(lower)).toBeFocused();
  await site.suggestion(lower).press('Enter');
  await expect(site.verdict).toContainText("Call Vito's No Frills first.", { timeout: 1600 });
  await expect(site.verdict).toContainText('confirm');
  await expect(site.verdict).toContainText('$0.31 less than Food Basics & Pharmacy');
  await expect(site.comparedFact('case', lower)).toContainText('Lowest, unconfirmed');
  await site.suggestion(metro).press('Enter');
  await expect(site.verdict).toContainText("Call Vito's No Frills first.");
  await expect(site.verdict).not.toContainText('Take the');
  await site.removeCompared(lower).press('Enter');
  await expect(site.verdict).toContainText('$2.70 under Metro');
  await site.suggestion(equal).press('Enter');
  await expect(site.verdict).toContainText('Call Real Canadian Superstore first.');
  await expect(site.verdict).toContainText('matches');
});

// Traces to: L2-025.6, L2-025.9 (part)
test('an unknown pack size cannot produce an equivalent price or a recommendation', async ({ page }) => {
  const site = new Site(page);
  const unsized = 'nofrills-perrier-699';
  await site.openComparison([fizz, unsized]);
  await expect(site.verdict).toContainText('We need a pack size.', { timeout: 1700 });
  await expect(site.verdict).toContainText('Perrier');
  await expect(site.verdict).not.toContainText('Take the');
  await expect(site.comparedFact('case', unsized)).toHaveText('Not published');
  await expect(site.comparedFact('unit', unsized)).toHaveText('Not published');
  await expect(site.comparisonVessel(unsized)).toHaveCount(0);
  await expect(site.comparedFact('water-level', unsized)).toContainText('pack size');
  await site.unit('500 mL').press('Space');
  await expect(site.comparedFact('unit', unsized)).toHaveText('Not published');
});

const metroFizz = 'metro-irresistible-sparkling-6x1l-549';
for (const [state, date, first, other, label] of [
  ['expired', '2026-12-31', fizz, metroFizz, 'Expired Dec 30'],
  ['upcoming', '2026-12-27', fizz, metroFizz, 'Upcoming · Starts Dec 30'],
  ['stale', '2027-01-01', lower, equal, 'Stale — checked Dec 24, 2026'],
]) {
  // Traces to: L2-025.7
  test(`the ${state} price stays visible without winning`, async ({ page }) => {
    const site = new Site(page);
    if (state === 'upcoming') {
      // Reuse the fixture end date so the start falls after the recorded check.
      await page.route('**/data/catalog.*.json', async (route) => {
        const json = await (await route.fetch()).json();
        const flyer = json.offers.find((offer: { id: string }) => offer.id === first);
        flyer.window.from = flyer.window.to;
        await route.fulfill({ json });
      });
    }
    await site.openComparison([first, other], `${date}T12:00:00-05:00`);
    await expect(site.comparedFact('product', first)).toContainText(label, { timeout: 1700 });
    await expect(site.comparedFact('validity', first)).toHaveText(label);
    await expect(site.comparedFact('case', first)).toContainText(`Lowest, ${state}`);
    await expect(site.verdict).toContainText('Not a fair race.', { timeout: 1500 });
    await expect(site.verdict).toContainText(label);
    await expect(site.verdict).not.toContainText(/Take the|Call .* first/);
  });
}

// Traces to: L2-025.2, L2-025.3 (part)
test('the cheaper still case and difference refer to the same 12 litres', async ({ page }) => {
  const site = new Site(page);
  await site.openComparison([metro, food]);
  await expect(site.verdict).toContainText('Take the Food Basics & Pharmacy Selection.');
  await expect(site.verdict).toContainText('$3.29 for 24 × 500 mL, $2.70 under Metro.');
  await expect(site.comparedFact('case', food)).toContainText('Lowest');
  await expect(site.comparedFact('case', metro)).toContainText('+$2.70');
  await site.unit('500 mL').press('Space');
  await expect(site.verdict).toContainText('$2.70 under Metro.');
});

// Traces to: L2-025.3
test('both cases in a tie have the same price and a written low marker', async ({ page }) => {
  const site = new Site(page);
  const ids = ['nofrills-pc-sparkling-12x355-575', 'rcss-pc-sparkling-12x355-575'];
  await site.openComparison(ids);
  await expect(site.verdict).toContainText('the same as');
  for (const id of ids) {
    await expect(site.comparedFact('case', id)).toContainText('$16.20');
    await expect(site.comparedFact('case', id)).toContainText('Lowest', { timeout: 1500 });
  }
});

// Traces to: L2-024.1, L2-024.3
test('from no selection to three offers each comparison prompt fits the next step', async ({ page }) => {
  const site = new Site(page);
  await site.open('/compare');
  await expect(site.emptyCompareTitle).toBeVisible();
  await expect(site.emptyCompareLink).toHaveAttribute('href', '/');
  await expect(site.comparisonProducts).toHaveCount(0);
  await site.suggestion(metro).press('Enter');
  await expect(site.emptyCompareTitle).toHaveCount(0);
  await expect(site.comparePrompt).toContainText('Add at least one more.', { timeout: 1600 });
  await expect(site.comparisonProducts).toHaveCount(1);
  await expect(site.verdict).toHaveCount(0);
  await site.suggestion(food).press('Enter');
  await expect(site.comparePrompt).toHaveCount(0);
  await expect(site.verdict).toBeVisible();
  expect(await site.comparisonIds()).toEqual([metro, food]);
  await site.suggestion(fizz).press('Enter');
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.comparisonIds()).toEqual([metro, food, fizz]);
  await expect(site.suggestions).toHaveCount(0);
});

// Traces to: L2-025.1, L2-025.8
test('phone comparison keeps all three sets of facts aligned with the store and proof', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  const ids = [food, metro, fizz];
  await site.openComparison(ids);
  await expect(site.comparisonStores).toHaveText([/Food Basics/, /Metro/, /Food Basics/]);
  const keys = ['water-level', 'product', 'case', 'unit', 'water', 'score', 'pack', 'km', 'drive', 'validity', 'proof'];
  expect(await site.comparisonMisalignments(keys)).toEqual([]);
  for (const id of ids) {
    await expect(site.comparedFact('score', id)).toContainText(/\d/);
    await expect(site.comparedFact('water', id)).toContainText(/Spring|Sparkling/);
    await expect(site.comparedFact('proof', id)).toContainText('Checked on');
    await expect(site.comparedSource(id)).toBeVisible();
    await expect(site.comparedSource(id)).toHaveAttribute('href', /^https:\/\//);
  }
  expect(await site.overflow()).toBeLessThanOrEqual(0);
});

// Traces to: L2-005.4, L2-025.1 (part), L2-014.1 (part)
test('regional comparison headings and verdicts qualify the branch once', async ({ page }) => {
  const site = new Site(page);
  const name = 'Metro (Outside Mississauga)';
  await site.markRegional('metro-iona');
  await site.openComparison([food, metro]);
  await expect(site.comparisonStores.nth(1)).toHaveText(name, { timeout: 1500 });
  await expect(site.verdict).toContainText('$2.70 under ' + name + '.');
  expect((await site.verdict.innerText()).match(/Outside Mississauga/g)).toHaveLength(1);
  await site.comparedScore(metro).press('Enter');
  await expect(site.dialog).toContainText(name);
  await page.keyboard.press('Escape');
  await expect(site.comparedScore(metro)).toBeFocused();
});

// Traces to: L2-025.1 (part), L2-025.2, L2-029.1 (part)
test('the comparison winner and its source column use the same Toronto day', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    const winner = json.offers.find((o: { id: string }) => o.id === food);
    // The check is the same instant, expressed on the next calendar day.
    const instant = Date.parse(winner.verifiedAt);
    winner.verifiedAt = new Date(instant + 14 * 3_600_000).toISOString().replace('Z', '+14:00');
    expect(Date.parse(winner.verifiedAt)).toBe(instant);
    await route.fulfill({ json });
  });
  await site.open('/compare');
  await site.suggestion(food).click();
  await site.suggestion(metro).click();
  await expect(site.verdict).toContainText('$2.70 under Metro');
  await expect(site.comparedFact('proof', food)).toContainText('Checked on Dec 27, 2026');
  await expect(site.verdict).toContainText('ends Dec 30, checked Dec 27', { timeout: 1400 });
  await expect(site.verdict).not.toContainText('checked Dec 28');
});
