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

// Traces to: L2-002.5 (part), L2-035.1 (part)
test('each shelf note calls its own store and skips a missing phone', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.shelfCalls).toHaveCount(2, { timeout: 1800 });
  await expect(site.shelfCalls.first()).toHaveAccessibleName("Call Vito's No Frills at (905) 279-1449");
  await expect(site.shelfCalls.first()).toHaveAttribute('href', 'tel:9052791449');
  await expect(site.shelfCalls.last()).toHaveAttribute('href', 'tel:9052734900');
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.stores.find((store: { id: string }) => store.id === 'nofrills-vitos').phone = '';
    await route.fulfill({ json });
  });
  await page.reload();
  await expect(site.shelfCalls).toHaveCount(1);
  await expect(site.shelfCalls).toHaveAttribute('href', 'tel:9052734900');
});

// Traces to: L2-002.5, L2-020.2 (part)
test('the shelf store opens its own dossier and takes focus back', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.shelfStores).toHaveCount(2, { timeout: 1800 });
  for (const [index, store] of ["Vito's No Frills", 'Real Canadian Superstore'].entries()) {
    const control = site.shelfStores.nth(index);
    await expect(control).toHaveAccessibleName(`About the store, ${store}`);
    await control.click();
    await expect(site.dialog).toHaveAccessibleName(store);
    await site.closeDialog.click();
    await expect(site.dialog).toHaveCount(0);
    await expect(control).toBeFocused();
  }
});

// Traces to: L2-002.6 (part), L2-015.3 (part)
test('the winning score opens its own breakdown and takes focus back', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroScore).toHaveAccessibleName(/Il Sorso 98 of 100 among still waters/, { timeout: 1800 });
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(site.heroScore).toBeVisible();
    expect(await site.heroScore.evaluate((button) => {
      const style = getComputedStyle(button);
      return button.clientHeight <= Math.max(parseFloat(style.minHeight), 2 * parseFloat(style.lineHeight)) + 1;
    })).toBe(true);
  }
  await site.heroScore.press('Enter');
  await expect(site.dialog).toHaveAccessibleName('How this is scored');
  await expect(site.dialog).toContainText('Selection Spring Water, Food Basics & Pharmacy');
  await expect(site.scoreTotal).toHaveText('98 of 100');
  await page.keyboard.press('Escape');
  await expect(site.heroScore).toBeFocused();
  await expect(site.dialog).toHaveCount(0);
});

// Traces to: L2-003.1, L2-035.3 (part)
test('the usual case price and selected equivalent come from seven still prices', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroSaving).toHaveText(
    '5.5% below the usual $3.48 for 24 × 500 mL ($0.29/L), the middle of 7 still water prices we found',
    { timeout: 2000 },
  );
  await site.unit('500 mL').click();
  await expect(site.heroSaving).toContainText('$3.48 for 24 × 500 mL ($0.15/500 mL)');
  await site.unit('24-pack').click();
  await expect(site.heroSaving).toContainText('$3.48 for 24 × 500 mL ($0.29/L)');
});

// Traces to: L2-001.4
test('the winning store names the other tied flyer', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    const offer = (id: string) => json.offers.find((entry: { id: string }) => entry.id === id);
    offer('metro-eska-spring-24x500-599').price = offer('foodbasics-selection-spring-24x500-329').price;
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.hero).toContainText('Also at this price: Metro', { timeout: 2000 });
});

// Traces to: L2-002.7, L2-035.4
test('only a conditional winner has member terms beside its price', async ({ page }) => {
  const site = new Site(page);
  const terms = 'Test only · Use the membership card at checkout';
  await site.open();
  await expect(site.heroPrice).toBeVisible();
  await expect(site.heroTerms).toHaveCount(0);
  await expect(site.heroPrice).not.toHaveAttribute('aria-describedby');
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers.find((o: { id: string }) => o.id === 'foodbasics-selection-spring-24x500-329').memberCondition = terms;
    await route.fulfill({ json });
  });
  await page.reload();
  await expect(site.heroPrice).toHaveAccessibleDescription(terms, { timeout: 2000 });
  await expect(site.heroTerms).toHaveText(terms);
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    const box = (await site.heroTerms.boundingBox())!;
    const price = (await site.heroPrice.boundingBox())!;
    expect(box.y - price.y - price.height).toBeLessThan(64);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  }
  const winner = 'foodbasics-selection-spring-24x500-329';
  const other = 'metro-eska-spring-24x500-599';
  await expect(site.offerRow(winner)).toContainText(terms);
  await expect(site.offerRow(other)).not.toContainText(terms);
  await site.saveBest.press('Enter');
  await site.compareBest.press('Enter');
  await page.goto('/deal/' + winner);
  await expect(site.dealCard).toContainText(terms);
  await page.goto('/deal/' + other);
  await site.compareDeal.press('Enter');
  await page.goto('/compare');
  await expect(site.comparisonProducts).toHaveCount(2);
  expect(await site.comparisonIds()).toEqual([winner, other]);
  await expect(site.comparisonProducts.first()).toContainText(terms);
  await expect(site.comparisonProducts.last()).not.toContainText(terms);
  await page.goto('/lista');
  await expect(site.ticketLines).toHaveCount(1);
  await expect(site.ticketLines).toContainText(terms);
});

// Traces to: L2-001.6
test('the lapsed best buy identifies the last price and reveals the older offers', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T00:01:00-05:00');
  await expect(site.title('No current still water deal')).toBeVisible();
  await expect(site.hero).toContainText('Last checked Dec 27, 2026.');
  await expect(site.lastDeal).toContainText("Not today's price", { timeout: 1500 });
  await expect(site.lastDeal).toContainText('Food Basics & Pharmacy');
  await expect(site.previousPrice).toHaveText('$0.27');
  await expect(site.previousPrice).toHaveCSS('text-decoration-line', 'line-through');
  await expect(site.heroPrice).toHaveCount(0);
  await expect(site.lapsedList).toHaveCount(0);
  await site.revealLapsed.press('Enter');
  await expect(site.lapsedList).toBeFocused();
  await expect(site.lapsedRows).toHaveCount(10);
});

// Traces to: L2-001.1, L2-002.1, L2-002.2, L2-008.1 (part)
test('the complete winning flyer keeps its facts in each headline unit', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.title('Best Buy of the Week')).toBeVisible();
  await expect(site.heroStore).toHaveText('Food Basics & Pharmacy, Hurontario & Dundas');
  await expect(site.heroProduct).toHaveText('Selection Spring Water');
  await expect(site.heroDrive).toHaveText('4–6 min drive (estimate)');
  await expect(site.heroCountdown).toContainText('Ends Dec 30');
  await expect(site.heroSource).toBeVisible();
  await expect(site.heroSource).toHaveAccessibleName(
    'Checked on Dec 27, 2026: source for Selection Spring Water at Food Basics & Pharmacy', { timeout: 1800 });
  await expect(site.heroSource).toHaveAttribute('href',
    'https://www.flyerdeals.ca/stores/food-basics/specials/selection-spring-water-offer-73528669/', { timeout: 1800 });
  for (const [choice, price, unit] of [
    ['$/L', '$0.27', 'per L'], ['500 mL', '$0.14', 'per 500 mL'], ['24-pack', '$3.29', 'per 24 × 500 mL'],
  ]) {
    await site.unit(choice).click();
    await expect(site.heroPrice).toHaveText(price);
    await expect(site.heroUnit).toHaveText(unit);
    await expect(site.heroFacts).toContainText('$0.14 each');
    await expect(site.heroFacts).toContainText('$3.29 for 24 × 500 mL');
    expect(await site.heroPrice.evaluate((el) => parseFloat(getComputedStyle(el).fontSize)))
      .toBeGreaterThan(await site.heroFacts.evaluate((el) => parseFloat(getComputedStyle(el).fontSize)));
  }
});

// Traces to: L2-002.4, L2-002.6
test('all winner actions point to the winning flyer and directions open a separate tab', async ({ page, context, guard }) => {
  const site = new Site(page);
  await site.open();
  for (const control of [site.saveBest, site.compareBest, site.heroDossier, site.heroCard, site.heroProof, site.heroScore]) {
    await expect(control).toBeVisible();
    await expect(control).toBeEnabled();
    await expect(control).toHaveAccessibleName(/Food Basics & Pharmacy/);
  }
  await expect(site.heroCard).toHaveAttribute('href', '/deal/foodbasics-selection-spring-24x500-329');
  const url = 'https://www.google.com/maps/dir/?api=1&origin=L5A+4E6,+Mississauga,+ON' +
    '&destination=2550%20Hurontario%20St%2C%20Mississauga%2C%20ON%20L5B%201N5';
  await expect(site.heroDirections).toHaveAttribute('href', url, { timeout: 1500 });
  await expect(site.heroDirections).toHaveAttribute('target', '_blank');
  await expect(site.heroDirections).toHaveAttribute('rel', /noopener/);
  // Inspect a real new tab without contacting Maps.
  await context.route('https://www.google.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<title>Map</title>' }));
  guard.allow(new RegExp('^request: GET ' + url.replace(/[.?+]/g, '\\$&') + '$'));
  const opened = page.waitForEvent('popup');
  await site.heroDirections.press('Enter');
  const map = await opened;
  await expect(map).toHaveURL(url);
  expect(await map.evaluate(() => window.opener === null)).toBe(true);
  await map.close();
});

// Traces to: L2-003.1, L2-003.2, L2-003.3, L2-035.3 (part)
test('no usual amount survives a smaller sample or a zero saving', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroSaving).toContainText('5.5% below the usual $3.48');
  await expect(site.heroSaving).toContainText('7 still water prices');
  for (const stores of [['foodbasics-hurontario', 'metro-iona'], ['foodbasics-hurontario', 'rcss-mavis', 'nofrills-vitos']]) {
    await page.route('**/data/catalog.*.json', async (route) => {
      const json = await (await route.fetch()).json();
      json.offers = json.offers.filter((o: { storeId: string }) => stores.includes(o.storeId));
      await route.fulfill({ json });
    }, { times: 1 });
    await page.reload();
    await expect(site.heroPrice).toHaveText('$0.27');
    await expect(site.heroSaving).toHaveCount(0, { timeout: 1200 });
    await expect(site.hero).not.toContainText('the usual');
  }
});

// Traces to: L2-004.1, L2-004.2
test('the winning countdown changes from days to tonight', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroWords).toContainText('Ends Dec 30, 3 days 12 hours left.', { timeout: 1300 });
  await expect(site.heroCountdown).toHaveText('Ends Dec 30, 3 days 12 hours left.');
  await expect(site.heroCountdown).toHaveAttribute('datetime', '2026-12-30');
  await page.clock.fastForward(3 * 86_400_000);
  await expect(site.heroCountdown).toHaveText('Ends tonight (Dec 30), 12 hours 0 minutes left.', { timeout: 1500 });
});

// Traces to: L2-004.3, L2-004.4, L2-032.1 (part)
test('the last minute of a flyer rolls into the new day without a reload', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-30T23:59:30-05:00');
  await expect(site.heroCountdown).toHaveText('Ends tonight (Dec 30), 1 minute left.');
  await expect(site.heroSaving).toContainText('the usual $3.48');
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  const navigations: string[] = [];
  page.on('framenavigated', (frame) => navigations.push(frame.url()));
  await page.clock.pauseAt(new Date('2026-12-31T04:59:59Z'));
  await expect(site.heroCountdown).toHaveText('Ends tonight (Dec 30), 1 minute left.');
  await page.clock.runFor(2000);
  await expect(site.title('No current still water deal')).toBeVisible({ timeout: 2000 });
  await expect(site.heroPrice).toHaveCount(0);
  await expect(site.heroSaving).toHaveCount(0);
  await expect(site.count).toHaveText('6 offers: 2 ranked, 4 unranked');
  await expect(site.rankedRows).toHaveCount(2);
  expect(await site.rankedIds()).toEqual([
    'metro-irresistible-sparkling-6x1l-549', 'metro-selection-sparkling-12x355-649',
  ]);
  expect(navigations).toEqual([]);
});


// Traces to: L2-035.3
test('the offer count, usual case price and saving change together on catalog refresh', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  await expect(site.heroSaving).toContainText('5.5% below the usual $3.48');
  await expect(site.heroSaving).toContainText('7 still water prices');

  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    const removed = ['nofrills-shelf-spring-24x500-298', 'rcss-shelf-spring-24x500-329'];
    json.offers = json.offers.filter((offer: { id: string }) => !removed.includes(offer.id));
    await route.fulfill({ json });
  });
  await page.reload();
  // Remaining still packs are all 12 L, in cents: 329, 348, 399, 599, 999.
  const tenths = Math.round((399 - 329) * 1000 / 399);
  await expect(site.count).toHaveText('14 offers: 9 ranked, 5 unranked');
  await expect(site.heroSaving).toContainText(`${tenths / 10}% below the usual $3.99`);
  await expect(site.heroSaving).toContainText('the middle of 5 still water prices');
});

// Traces to: L2-002.1 (part), L2-002.2, L2-050.2 (part)
test('the waterline price and its reflection track each live unit', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  await expect(site.priceScene).toBeVisible({ timeout: 1200 });
  await expect(site.sceneBottles).toHaveCount(2);
  await expect(site.sceneBottles.first()).toHaveAttribute('href', 'art/bottle-tilted.webp');
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: width === 360 ? 640 : 720 });
    await page.emulateMedia({ colorScheme: width === 360 ? 'dark' : 'light' });
    await expect(site.surfaceLine).toHaveAttribute('d', /^M0 .*Q.*L/);
    for (const [label, price] of [['$/L', '$0.27'], ['500 mL', '$0.14'], ['24-pack', '$3.29']]) {
      await site.unit(label).click();
      await expect(site.heroPrice).toHaveText(price);
      await expect(site.priceReflection).toHaveText(price);
      await expect(site.priceReflection).toHaveAttribute('aria-hidden', 'true');
      const box = (await site.heroPrice.boundingBox())!;
      const wave = (await site.surfaceLine.boundingBox())!;
      expect(box.y).toBeLessThan(wave.y);
      expect(box.y + box.height).toBeGreaterThan(wave.y + wave.height);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(await site.overflow()).toBeLessThanOrEqual(0);
    }
  }
});

// Traces to: L2-002.1, L2-002.7 (part)
test('the winning pack stays with the shop, drive and product under the price', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroPack).toHaveText('24 bottles for $3.29. That’s $0.14 each.', { timeout: 1400 });
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: width === 360 ? 640 : 720 });
    await site.unit(width === 360 ? '24-pack' : '500 mL').click();
    await expect(site.heroPack).toHaveText('24 bottles for $3.29. That’s $0.14 each.');
    await expect(site.heroWords).toContainText('Food Basics & Pharmacy, Hurontario & Dundas');
    await expect(site.heroWords).toContainText('Selection Spring Water');
    await expect(site.heroWords).toContainText('4–6 min drive (estimate)');
    await expect(site.heroStore).toBeInViewport({ ratio: 1 });
    expect(await site.overflow()).toBeLessThanOrEqual(0);
  }
});

// Traces to: L2-002.4, L2-002.6, L2-047.1 (part)
test('the waterline actions keep directions, the board and the winning offer in reach', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open();
  await expect(site.heroToBoard).toBeVisible({ timeout: 1300 });
  await expect(site.heroDirections).toHaveText('Get directions');
  await expect(site.heroActions).toContainText('Add to La Mia Lista');
  await expect(site.heroActions).toContainText('Compare');
  await expect(site.heroActions).toContainText('Store dossier');
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 740 });
    for (const control of [site.heroToBoard, site.heroDirections, site.heroDossier, site.saveBest, site.compareBest]) {
      const box = (await control.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
    await site.heroToBoard.press('Enter');
    await expect(site.resultsHeading).toBeFocused();
    expect(await site.overflow()).toBeLessThanOrEqual(0);
  }
});

// Traces to: L2-002.5, L2-002.6, L2-003.1 (part)
test('the lower shelf hint leads to the complete evidence and winner facts', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroWords).toContainText('No Frills may be lower, at $2.98.', { timeout: 1400 });
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await site.seeWhy.press('Enter');
    await expect(site.heroEvidence).toBeFocused();
    await expect(site.heroEvidence).toContainText('Shelf price, confirm in store.');
    await expect(site.heroEvidence).toContainText('5.5% below the usual');
    await expect(site.heroEvidence).toContainText('$3.29 for 24 × 500 mL');
    const notes = (await site.shelfTip.boundingBox())!;
    const facts = (await site.heroFacts.boundingBox())!;
    if (width === 360) expect(facts.y).toBeGreaterThanOrEqual(notes.y + notes.height);
    else expect(facts.x).toBeGreaterThanOrEqual(notes.x + notes.width);
    expect(await site.overflow()).toBeLessThanOrEqual(0);
  }
});

// Traces to: L2-001.6, L2-050.2 (part), L2-047.5 (part)
test('the dry waterline keeps a previous pack separate from current shopping', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open('/', '2026-12-31T00:01:00-05:00');
  await expect(site.emptyBottle).toHaveAttribute('aria-hidden', 'true', { timeout: 1300 });
  await expect(site.priceScene).toHaveCount(0);
  await expect(site.lastDeal).toContainText('Selection Spring Water, 24 × 500 mL');
  await expect(site.lastDeal).toContainText('Expired Dec 30');
  await site.unit('24-pack').click();
  await expect(site.previousPrice).toHaveText('$3.29');
  await expect(site.previousPrice).toHaveCSS('text-decoration-line', 'line-through');
  await expect(site.lastDeal).toContainText("Not today's price.");
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 740 });
    await page.emulateMedia({ colorScheme: width === 360 ? 'dark' : 'light' });
    await expect(site.emptyBottle).toBeVisible();
    expect(await site.overflow()).toBeLessThanOrEqual(0);
  }
  await site.currentFromDry.press('Enter');
  await expect(site.resultsHeading).toBeFocused();
  await site.stickerFromDry.click();
  await expect(site.stickerPrice).toBeVisible();
});

// Traces to: L2-049.1, L2-049.2 (part)
test('the water rises once, responds briefly and stops immediately for reduced motion', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await site.watchWaterline();
  await site.open();
  await expect(site.heroPrice).toBeVisible();
  await page.clock.pauseAt(new Date('2026-12-27T12:00:05-05:00'));
  await page.clock.runFor(32);
  expect(await site.surfaceChanges()).toBeGreaterThan(1);
  const resting = await site.surfaceLine.getAttribute('d');
  await site.touchSurface();
  await page.clock.runFor(96);
  expect(await site.surfaceLine.getAttribute('d')).not.toBe(resting);
  await page.clock.fastForward(2100);
  await page.clock.runFor(32);
  expect(await site.surfaceLine.getAttribute('d')).toBe(resting);
  await site.touchSurface();
  await page.clock.runFor(96);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(async () => {
    await page.clock.runFor(32);
    return site.surfaceLine.getAttribute('d');
  }).toBe(resting);
  await site.touchSurface();
  await page.clock.runFor(96);
  expect(await site.surfaceLine.getAttribute('d')).toBe(resting);
  await expect(site.heroPrice).toHaveText('$0.27');
});

for (const colorScheme of ['light', 'dark'] as const) {
  // Traces to: L2-002.3, L2-050.2 (part)
  test(`winning price and store fit before scrolling in ${colorScheme}`, async ({ page }) => {
    const site = new Site(page);
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 360, height: 640 });
    await site.open();
    for (const [width, height] of [[360, 640], [1280, 720]]) {
      await page.setViewportSize({ width, height });
      await expect(site.heroPrice).toHaveText('$0.27');
      await site.settle();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => scrollY)).toBe(0);
      expect(await site.overflow()).toBe(0);
      const bar = (await site.headerBar.boundingBox())!;
      let bottom = bar.y + bar.height;
      // Both halves of the price are clipped to this SVG, including the reflection.
      for (const line of [site.heading, site.priceScene, site.heroStore]) {
        await expect(line).toBeInViewport({ ratio: 1, timeout: 1500 });
        const box = (await line.boundingBox())!;
        expect(box.y).toBeGreaterThanOrEqual(bottom);
        bottom = box.y + box.height;
      }
      expect(bottom).toBeLessThanOrEqual(width === 360 ? (await site.mainNavigation.boundingBox())!.y : height);
    }
  });
}
