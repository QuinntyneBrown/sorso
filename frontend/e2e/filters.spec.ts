import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-016.2
test('the distance control offers three radii and keeps only the four nearby offers', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  const choices = ['Any', '2 km', '5 km', '10 km'];
  await expect(site.distanceOptions).toHaveText(['any distance', '2 km', '5 km', '10 km'], { timeout: 2000 });
  await site.distance.selectOption('2');
  await expect(site.count).toHaveText('4 offers: 2 ranked, 2 unranked');
  await expect(site.rowStores).toHaveCount(4);
  expect((await site.rowStores.allTextContents()).sort()).toEqual([
    'Food Basics & Pharmacy', 'Food Basics & Pharmacy', 'Food Basics & Pharmacy', 'FreshCo',
  ]);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.openFilters.click();
  await expect(site.distanceOptions).toHaveText(choices);
  await expect(site.distance).toHaveValue('2');
});

// Traces to: L2-016.4
test('a store with no price remains in the choices with a disabled zero', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.openFilters.click();
  await expect(site.storeChoices).toHaveCount(9, { timeout: 2000 });
  await expect(site.unpricedChoice).toBeDisabled();
  await site.storeFilter.selectOption('foodbasics-hurontario');
  await site.sheetDistance.selectOption('2');
  await expect(site.storeFilter).toHaveValue('foodbasics-hurontario');
  await site.applyFilterSheet.click();
  await expect(site.rowStores).toHaveCount(3);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.openFilters.click();
  await expect(site.unpricedChoice).toBeDisabled();
  await expect(site.storeFilter).toHaveValue('foodbasics-hurontario');
});

// Traces to: L2-044.1, L2-044.2, L2-044.4
test('the shortest way back removes only the filters named and focuses the results', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.brand.selectOption('eska');
  await site.sentencePack.selectOption('cans');
  await expect(site.recoveryChoices).toHaveCount(2, { timeout: 1500 });
  await site.distance.selectOption('2');
  await expect(site.noMatches).toContainText('Eska + Cans + Within 2 km');
  await expect(site.recoveryChoices).toHaveCount(3);
  for (const [index, text] of [
    'Drop “Eska” and “cans” to see 4 offers, from $0.27 per L',
    'Drop “Eska” and “within 2 km” to see 3 offers, from $1.35 per L',
    'Drop “cans” and “within 2 km” to see 1 offer, from $0.50 per L',
  ].entries()) {
    await expect(site.recoveryChoices.nth(index)).toHaveAccessibleName(new RegExp(text.replace('$', '\\$')));
  }
  await site.recoveryChoices.first().click();
  await expect(site.resultsHeading).toBeFocused();
  await expect(site.distance).toHaveValue('2');
  await expect(site.rowStores).toHaveCount(4);
  await site.brand.selectOption('eska');
  await site.clearFilters.click();
  await expect(site.resultsHeading).toBeFocused();
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
});

// Traces to: L2-016.1, L2-016.3
test('two brands combine before the pack narrows the visible prices', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.waterKind.selectOption('still');
  await expect(site.count).toHaveText('7 offers: 2 ranked, 5 unranked');
  await expect(site.visibleOffers).toHaveCount(7);
  await site.waterKind.selectOption('any');
  await site.sentencePack.selectOption('cans');
  await expect(site.count).toHaveText('3 offers: 3 ranked, 0 unranked', { timeout: 1500 });
  await site.sentencePack.selectOption('');
  await expect(site.count).toContainText('16 offers:');
  await site.brand.selectOption('selection');
  await expect(site.openFilters).toHaveAccessibleName('All filters (1 on)');
  await site.openFilters.click();
  await site.filterCheck(/^PC Blue Menu/).check();
  await site.applyFilterSheet.click();
  await expect(site.visibleOffers).toHaveCount(5);
  await site.sentencePack.selectOption('cans');
  await expect(site.visibleOffers).toHaveCount(3);
  expect(await site.visibleIds()).toEqual([
    'nofrills-pc-sparkling-12x355-575',
    'rcss-pc-sparkling-12x355-575',
    'metro-selection-sparkling-12x355-649',
  ]);
  await site.sentencePack.selectOption('');
  await site.sentencePack.selectOption('large_bottles');
  await expect(site.visibleOffers).toHaveCount(1);
  expect(await site.visibleIds()).toEqual(['rcss-pc-sparkling-1l-125']);
});

// Traces to: L2-016.4, L2-016.5
test('empty choices show zero and unnamed offers require an explicit label', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T12:00:00-05:00');
  await expect(site.zeroEska).toBeDisabled();
  await expect(site.zeroUnsized).toBeDisabled();
  await site.chooseLabel('store');
  await expect(site.visibleOffers).toHaveCount(2, { timeout: 1600 });
  expect(await site.visibleIds()).toEqual([
    'metro-irresistible-sparkling-6x1l-549', 'metro-selection-sparkling-12x355-649',
  ]);
  await site.chooseLabel('national');
  await expect(site.visibleOffers).toHaveCount(1);
  expect(await site.visibleIds()).toEqual(['freshco-shelf-aquafina-24x500-999']);
  await site.chooseLabel('any');
  await site.brand.selectOption('unnamed');
  await expect(site.visibleOffers).toHaveCount(3);

  const unnamed = 'rcss-shelf-spring-24x500-329';
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers.find((offer: { id: string }) => offer.id === unnamed).label = 'store';
    await route.fulfill({ json });
  });
  await page.reload();
  await site.chooseLabel('store');
  await expect(site.visibleOffers).toHaveCount(3);
  expect(await site.visibleIds()).toContain(unnamed);
});

// Traces to: L2-018.5, L2-016.1 (part)
test('phone shortcuts and sort stay above the tabs with an active filter count', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await site.open();
  await site.count.scrollIntoViewIfNeeded();
  await expect(site.openFilters).toHaveAccessibleName('All filters', { timeout: 1400 });
  await expect(site.quickChoices).toHaveText(['Still', 'Sparkling', 'Within 5 km', 'Store brand', 'Cans']);
  await site.quickChoices.first().focus();
  for (const choice of await site.quickChoices.all()) {
    await expect(choice).toBeFocused();
    await expect(choice).toBeInViewport({ ratio: 1 });
    expect((await choice.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await page.keyboard.press('Tab');
  }
  await site.chip(/^Cans$/).press('Enter');
  await expect(site.openFilters).toHaveAccessibleName('All filters (1 on)');
  await site.chip(/^Closest$/).press('Enter');
  await expect(site.sortAnnouncement).toHaveText('Sorted by closest drive');
  await expect(site.chip(/^Closest$/)).toHaveAttribute('aria-pressed', 'true');
  await expect(site.openFilters).toBeInViewport({ ratio: 1 });
  const dock = (await site.sortDock.boundingBox())!;
  expect(dock.y + dock.height).toBeLessThanOrEqual((await site.mainNavigation.boundingBox())!.y);
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-018.1, L2-018.6, L2-016.4 (part)
test('the full phone sheet offers all six filters and updates its closing count immediately', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  await site.openFilters.press('Enter');
  await expect(site.dialog).toHaveAccessibleName('Filters');
  await expect(site.brandChecks).toHaveCount(7, { timeout: 1400 });
  await expect(site.packChecks).toHaveCount(4);
  await expect(site.sheetSelects).toHaveCount(4);
  await expect(site.unpricedChoice).toBeDisabled();
  await expect(site.closeDialog).toBeFocused();
  const box = (await site.dialog.boundingBox())!;
  expect(box.width).toBe(360);
  expect(box.y).toBeGreaterThan(0);
  expect(box.y + box.height).toBeCloseTo(640);
  await expect(site.filterCount).toHaveText('16 offers match');
  await expect(site.applyFilterSheet).toHaveText('Show 16 offers');
  await site.filterCheck(/^Eska/).press('Space');
  await expect(site.filterCheck(/^Eska/)).toBeChecked();
  await expect(site.filterCheck(/^Cans/)).toHaveAccessibleName('Cans 3');
  await expect(site.applyFilterSheet).toHaveText('Show 1 offer');
  await site.filterCheck(/^Cans/).press('Space');
  await expect(site.filterCount).toContainText('No matches');
  await expect(site.applyFilterSheet).toHaveText('Show 0 offers');
  await site.filterCheck(/^Cans/).press('Space');
  await expect(site.filterCount).toHaveText('1 offer matches');
  await expect(site.applyFilterSheet).toHaveText('Show 1 offer');
  await expect(site.applyFilterSheet).toBeInViewport({ ratio: 1 });
  await site.applyFilterSheet.press('Enter');
  await expect(site.openFilters).toBeFocused();
  await expect(site.count).toHaveText('1 offer: 1 ranked, 0 unranked');
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-018.2 (part), L2-018.6, L2-016.1
test('the full filters center from 768px and retain both selections and focus', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 768, height: 860 });
  await site.open();
  await expect(site.openFilters).toHaveAccessibleName('All filters', { timeout: 1400 });
  for (const width of [768, 1280]) {
    await page.setViewportSize({ width, height: 860 });
    await site.openFilters.press('Enter');
    await expect(site.closeDialog).toBeFocused();
    const rect = (await site.dialog.boundingBox())!;
    expect(rect.width).toBe(620);
    expect(rect.x * 2 + rect.width).toBeCloseTo(width);
    expect(rect.y * 2 + rect.height).toBeCloseTo(860);
    await expect(site.brandChecks).toHaveCount(7);
    await expect(site.sheetSelects).toHaveCount(4);
    const cans = site.filterCheck(/^Cans/);
    if (width === 768) {
      await cans.press('Space');
      await expect(site.filterCount).toHaveText('3 offers match');
      await expect(site.applyFilterSheet).toHaveText('Show 3 offers');
      await page.keyboard.press('Escape');
      await expect(site.openFilters).toHaveAccessibleName('All filters (1 on)');
      await expect(site.count).toContainText('3 offers:');
    } else {
      await expect(cans).toBeChecked();
      await site.resetSheet.press('Enter');
      await expect(site.closeDialog).toBeFocused();
      await expect(site.applyFilterSheet).toHaveText('Show 16 offers');
      await site.closeDialog.press('Enter');
      await expect(site.count).toContainText('16 offers:');
    }
    await expect(site.openFilters).toBeFocused();
    expect(await site.overflow()).toBe(0);
  }
});

// Traces to: L2-018.3, L2-018.4
test('each filter removal keeps a keyboard path back to the results or the sheet', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await site.openFilters.press('Enter');
  await site.filterCheck(/^Eska/).press('Space');
  await site.filterCheck(/^Cans/).press('Space');
  await expect(site.sheetRemovals).toHaveText(['Eska', 'Cans'], { timeout: 1400 });
  await site.sheetRemovals.last().press('Enter');
  await expect(site.sheetRemovals.first()).toBeFocused();
  await site.sheetRemovals.first().press('Enter');
  await expect(site.closeDialog).toBeFocused();
  await site.filterCheck(/^Eska/).press('Space');
  await site.filterCheck(/^Cans/).press('Space');
  await site.applyFilterSheet.press('Enter');
  await expect(site.removals.first()).toHaveAccessibleName('Remove filter: Eska');
  await site.removals.first().press('Enter');
  await expect(site.removals.first()).toHaveAccessibleName('Remove filter: Cans');
  await expect(site.removals.first()).toBeFocused();
  await expect(site.removals.first()).toHaveCSS('min-height', '44px');
  await site.removals.first().press('Enter');
  await expect(site.resultsHeading).toBeFocused();
  await expect(site.count).toContainText('16 offers:');
  await site.chip(/^Cans$/).press('Enter');
  await site.clearActive.press('Enter');
  await expect(site.resultsHeading).toBeFocused();
  await expect(site.removals).toHaveCount(0);
});

// Traces to: L2-044.1, L2-044.2, L2-044.4
test('single removals show a readable lowest price and source on the phone', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await site.openFilters.press('Enter');
  await site.filterCheck(/^Eska/).press('Space');
  await site.filterCheck(/^Cans/).press('Space');
  await site.applyFilterSheet.press('Enter');
  await expect(site.noMatches).toContainText('None of the current offers matches Eska + Cans.', { timeout: 1400 });
  await expect(site.recoveryChoices).toHaveText([
    'Drop “Eska” to see 3 offers, from $1.35 per L',
    'Drop “cans” to see 1 offer, from $0.50 per L',
  ]);
  await expect(site.recoveryChoices.first()).toHaveCSS('text-decoration-line', 'underline');
  await expect(site.recoverySources).toHaveCount(2);
  for (const link of await site.recoverySources.all()) await expect(link).toHaveAttribute('href', /^https:\/\//);
  expect(await site.overflow()).toBe(0);
  await site.changeFilters.press('Enter');
  await site.filterCheck(/^Cans/).press('Space');
  await site.applyFilterSheet.press('Enter');
  await expect(site.resultsHeading).toBeFocused();
  await expect(site.rowStores).toHaveCount(1);
});

// Traces to: L2-018.2 (part), L2-016.1 (part), L2-016.3
test('the inline sentence shares water and brand choices with the full filters', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 768, height: 820 });
  await site.open();
  await expect(site.sentence).toBeVisible({ timeout: 1500 });
  await expect(site.sentence).toContainText('Show');
  await expect(site.kindChoices).toHaveText(['every water', 'still water', 'sparkling water']);
  await expect(site.brandChoices).toHaveText([
    'any brand', 'Selection', 'Eska', 'Aquafina', 'Irresistible', 'PC Blue Menu', 'Perrier', 'no named brand',
  ]);
  await site.waterKind.press('s');
  await expect(site.waterKind).toHaveValue('still');
  await expect(site.count).toContainText('7 offers:');
  await page.keyboard.press('Tab');
  await expect(site.brand).toBeFocused();
  await site.brand.selectOption('eska');
  await expect(site.count).toContainText('1 offer:');
  await site.openFilters.press('Enter');
  await expect(site.filterCheck(/^Eska/)).toBeChecked();
  await site.filterCheck(/^Perrier/).press('Space');
  await site.applyFilterSheet.press('Enter');
  await expect(site.brand).toHaveValue('many');
  await expect(site.brandChoices).toContainText(['2 brands']);
  await site.brand.selectOption('');
  await expect(site.count).toContainText('7 offers:');
  await expect(site.waterKind).toHaveValue('still');
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-018.2 (part), L2-018.4, L2-016.2, L2-016.3
test('pack and radius in the sentence follow the same multiple choices and limits', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 768, height: 820 });
  await site.open();
  await expect(site.packChoices).toHaveText([
    'any pack', 'small bottles', '1 L bottles', 'cans', 'packs with no size',
  ], { timeout: 1500 });
  await site.brand.press('Tab');
  await expect(site.sentencePack).toBeFocused();
  await site.sentencePack.selectOption('cans');
  await expect(site.count).toContainText('3 offers:');
  await site.sentencePack.press('Tab');
  await expect(site.distance).toBeFocused();
  await site.distance.press('2');
  await expect(site.distance).toHaveValue('2');
  await expect(site.noMatches).toBeVisible();
  await site.openFilters.press('Enter');
  await expect(site.filterCheck(/^Cans/)).toBeChecked();
  await site.filterCheck(/^Small bottles/).press('Space');
  await site.applyFilterSheet.press('Enter');
  await expect(site.sentencePack).toHaveValue('many');
  await expect(site.packChoices).toContainText(['2 packs']);
  await expect(site.distance).toHaveValue('2');
  await site.sentencePack.selectOption('');
  await expect(site.count).toContainText('4 offers:');
  await site.distance.selectOption('');
  await expect(site.count).toContainText('16 offers:');
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-018.2, L2-018.4
test('the sentence ends with sort and All filters in keyboard order', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await site.open();
  await expect(site.sentenceSelects).toHaveCount(5, { timeout: 1500 });
  await expect(site.sortChoices).toHaveText(['cheapest first', 'best score first', 'closest first']);
  await site.distance.press('Tab');
  await expect(site.sortBy).toBeFocused();
  await site.sortBy.press('b');
  await expect(site.sortAnnouncement).toHaveText('Sorted by highest Il Sorso');
  await page.keyboard.press('Tab');
  await expect(site.openFilters).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(site.closeDialog).toBeFocused();
  await site.storeFilter.selectOption('metro-iona');
  await site.filterCheck(/^Eska/).press('Space');
  await expect(site.applyFilterSheet).toHaveText('Show 1 offer');
  await site.applyFilterSheet.press('Enter');
  await expect(site.openFilters).toBeFocused();
  await expect(site.brand).toHaveValue('eska');
  await expect(site.sortBy).toHaveValue('value');
  await site.sortBy.selectOption('drive');
  await expect(site.sortAnnouncement).toHaveText('Sorted by closest drive');
  await site.sortBy.selectOption('price');
  await expect(site.sortAnnouncement).toContainText('lowest price per litre');
  await expect(site.count).toContainText('1 offer:');
  await expect(site.storeFilter).toHaveCount(0);
});

// Traces to: L2-018.2, L2-018.4, L2-018.5
test('resizing across 768 keeps selections and a visible filter focus target', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const phone = { width: 360, height: 800 };
  const tablet = { width: 768, height: 800 };
  await page.setViewportSize(tablet);
  await site.open();
  await site.sentencePack.selectOption('cans');
  await expect(site.count).toContainText('3 offers:');
  await site.sortBy.selectOption('drive');
  await expect(site.sortBy).toHaveValue('drive');
  await site.sortBy.focus();
  await page.setViewportSize(phone);
  await expect(site.sentence).toBeHidden();
  await expect(site.openFilters).toBeFocused({ timeout: 1500 });
  await expect(site.chip(/^Closest$/)).toHaveAttribute('aria-pressed', 'true');
  await expect(site.chip(/^Cans$/)).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Enter');
  await expect(site.filterCheck(/^Cans/)).toBeChecked();
  await site.filterCheck(/^Small bottles/).press('Space');
  await page.setViewportSize(tablet);
  await expect(site.filterCheck(/^Small bottles/)).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(site.openFilters).toBeFocused();
  await expect(site.sentencePack).toHaveValue('many');
  await expect(site.sortBy).toHaveValue('drive');
  await page.keyboard.press('Enter');
  await site.filterCheck(/^Cans/).press('Space');
  await page.setViewportSize(phone);
  await site.applyFilterSheet.press('Enter');
  await expect(site.openFilters).toBeFocused();
  await expect(site.openFilters).toHaveAccessibleName('All filters (1 on)');
  expect(await site.overflow()).toBe(0);
  await site.chip(/^Closest$/).focus();
  await page.setViewportSize(tablet);
  await expect(site.openFilters).toBeFocused();
  await expect(site.sentencePack).toHaveValue('small_bottles');
  expect(await site.overflow()).toBe(0);
});


// Traces to: L2-047.1 (part), L2-018.1 (part)
test('an early filter removal keeps focus as the sheet finishes closing', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await site.openFilters.press('Enter');
  await site.filterCheck(/^Eska/).press('Space');
  await site.filterCheck(/^Cans/).press('Space');
  await expect(site.sheetRemovals).toHaveText(['Eska', 'Cans']);
  expect(await site.closeAndFocusRemoval()).toBe(true);
  await expect(site.dialog).toHaveCount(0);
  await expect(site.removals.first()).toBeFocused({ timeout: 1300 });
  await page.keyboard.press('Enter');
  await expect(site.removals).toHaveText(['Cans']);
  await expect(site.removals.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(site.resultsHeading).toBeFocused();
});


// Traces to: L2-018.3, L2-018.4 (part)
test('a rapid removal after Apply preserves the last checkbox change', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open();
  await site.openFilters.press('Enter');
  await site.filterCheck(/^Eska/).press('Space');
  await expect(site.sheetRemovals).toHaveText(['Eska']);
  await site.selectPackAndRemoveBrandBeforeRender();
  await expect(site.dialog).toHaveCount(0);
  await expect(site.removals).toHaveText(['Cans'], { timeout: 1300 });
  await expect(site.removals.first()).toBeFocused();
});
