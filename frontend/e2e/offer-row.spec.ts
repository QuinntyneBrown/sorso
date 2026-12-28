import { expect, test } from './guard';
import { Site } from './pages/site.page';
import fixture from './fixtures/catalog.source.json';

// Traces to: L2-006.2 (part), L2-006.9 (part)
test('collapsed phone rows show the actual pack beside each unit amount', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open();
  await expect(site.rankedPrices.first()).toHaveText('$0.27');
  await expect(site.rowPack(0, '$3.29 for 24 × 500 mL')).toBeVisible({ timeout: 1500 });
  await expect(site.rankedPrices.nth(2)).toHaveText('$0.74');
  await expect(site.rowPack(2, '$4.44 for 6 × 1 L')).toBeVisible();
  await site.unit('500 mL').click();
  await expect(site.rankedPrices.nth(2)).toHaveText('$0.37');
  await expect(site.rowPack(2, '$4.44 for 6 × 1 L')).toBeVisible();
  await expect(site.rowDetails).toHaveCount(0);
  expect(await site.documentRoot.evaluate((el) => el.scrollWidth)).toBeLessThanOrEqual(360);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(site.rowPack(0, '$3.29 for 24 × 500 mL')).toHaveCount(1, { timeout: 1200 });
});

// Traces to: L2-006.3 (part), L2-035.1 (part)
test('expanded rows give each store’s own drive estimate and omit a store missing the range', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.moreForRank(0).click();
  await expect(site.rowDetails.first()).toContainText('Drive (estimate) 4–6 min, 1.77 km', { timeout: 1500 });
  await site.moreForRank(1).click();
  await expect(site.rowDetails.last()).toContainText('Drive (estimate) 6–9 min, 3.51 km');
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    delete json.stores.find((s: { id: string }) => s.id === 'metro-iona').driveMin;
    await route.fulfill({ json });
  });
  await page.reload();
  await expect(site.rejectedNotice).toContainText('3 offers could not be shown');
  await expect(site.count).toHaveText('13 offers: 6 ranked, 7 unranked');
  expect(await site.rankedIds()).not.toContain('metro-eska-spring-24x500-599');
});

// Traces to: L2-006.2 (part), L2-008.2 (part)
test('the row and store details use the unit beside the visible price', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.moreForRank(0).click();
  for (const [choice, price, unit] of [
    ['500 mL', '$0.14', 'per 500 mL'], ['24-pack', '$3.29', 'per 24 × 500 mL'], ['$/L', '$0.27', 'per L'],
  ]) {
    await site.unit(choice).click();
    const fact = price + ' ' + unit;
    await expect(site.rankedPrices.first()).toHaveText(price);
    await expect(site.rowDetails).toContainText(fact, { timeout: 1500 });
    expect(await site.leadingUnit(unit).evaluate((el) => el.getBoundingClientRect().width)).toBeGreaterThan(10);
    expect(await site.leadingPrice.ariaSnapshot()).toContain(unit);
    await site.heroDossier.click();
    await expect(site.dossierWinner).toContainText(fact);
    if (choice !== '$/L') await expect(site.dossierWinner).not.toContainText('$0.27 per L');
    await site.closeDialog.click();
  }
});

// Traces to: L2-006.4, L2-006.8
test('collapsed rows explain both the chain price and the priced end of a pack range', async ({ page }) => {
  const site = new Site(page);
  const shelf = 'nofrills-shelf-spring-24x500-298';
  const range = 'rcss-perrier-750';
  await site.open();
  await expect(site.offerRow(shelf)).toContainText('Shelf price, confirm in store');
  await expect(site.offerRow(shelf)).toContainText("Seen online for the chain's Toronto stores on Dec 24, 2026.", { timeout: 1500 });
  await expect(site.offerRow(shelf)).toContainText('This store may charge a different price.');
  await expect(site.rowScore(shelf)).toHaveCount(0);
  await expect(site.rowRank(shelf)).toHaveText('Unranked');
  await site.brand.selectOption('perrier');
  await expect(site.rowAmount(range)).toHaveText('$2.84');
  await expect(site.offerRow(range)).toContainText('The pack holds 2.64 to 3 L. We price it by the smaller one.');
  await expect(site.rowDetails).toHaveCount(0);
});

// Traces to: L2-006.5, L2-035.1 (part)
test('unsized rows keep the exact sticker in every unit mode', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.brand.selectOption('perrier');
  for (const choice of ['$/L', '500 mL', '24-pack']) {
    await site.unit(choice).click();
    for (const [id, sticker] of [['nofrills-perrier-699', '$6.99'], ['foodbasics-sanpellegrino-perrier-899', '$8.99']]) {
      await expect(site.offerRow(id)).toContainText('Pack size not given', { timeout: 1500 });
      await expect(site.rowAmount(id)).toHaveText(sticker);
      await expect(site.offerRow(id)).toContainText('as sold');
      await expect(site.offerRow(id)).not.toContainText(/per (L|500 mL|24 × 500 mL)/);
      await expect(site.rowRank(id)).toHaveText('Unranked');
      await expect(site.rowScore(id)).toHaveCount(0);
    }
  }
});

// Traces to: L2-006.10, L2-047.5 (part), L2-062.2 (part)
test('water levels show the same bottle counts as the expanded row', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  const first = 'foodbasics-selection-spring-24x500-329';
  for (const [id, bottles, fill] of [
    [first, '7.3', 85], ['metro-eska-spring-24x500-599', '4.0', 47], ['nofrills-shelf-spring-24x500-298', '8.1', 94],
  ] as const) {
    await expect(site.waterTrack(id)).toHaveAccessibleName(
      'One dollar buys the equivalent of ' + bottles + ' bottles of 500 mL', { timeout: 1800 });
    expect(await site.waterPercent(id)).toBe(fill);
    expect(await site.waterFill(id).evaluate((el) => el.getAnimations().length)).toBe(0);
  }
  await site.moreForRank(0).click();
  await expect(site.rowDetails).toContainText('One dollar buys 7.3 × 500 mL');
  await site.brand.selectOption('perrier');
  await expect(site.offerRow('nofrills-perrier-699')).toBeVisible();
  await expect(site.waterTrack('nofrills-perrier-699')).toHaveCount(0);
});

// Traces to: L2-006.11
test('filtering out the cheapest flyer rescales every channel without changing its count', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  const metro = 'metro-eska-spring-24x500-599';
  const shelf = 'nofrills-shelf-spring-24x500-298';
  await site.storeFilter.selectOption('metro-iona');
  await expect(site.waterTrack(metro)).toBeVisible();
  expect(await site.waterPercent(metro)).toBe(85);
  await expect(site.waterTrack(metro)).toHaveAccessibleName(/4\.0 bottles/);
  await site.sortBy.selectOption('drive');
  expect(await site.waterPercent(metro)).toBe(47);
  await site.sortBy.selectOption('price');
  await site.storeFilter.selectOption('nofrills-vitos');
  await expect(site.waterTrack(shelf)).toBeVisible();
  expect(await site.waterPercent(shelf)).toBe(97);
  expect(await site.waterPercent('nofrills-pc-sparkling-12x355-575')).toBe(18);
  await site.storeFilter.selectOption('');
  expect(await site.waterPercent(shelf)).toBe(94);
  await expect(site.waterTrack(shelf)).toHaveAccessibleName(/8\.1 bottles/);
});

// Traces to: L2-006.1, L2-006.3
test('the two sixth places keep their own actions when expanded on a phone', async ({ page }) => {
  const site = new Site(page);
  const first = 'nofrills-pc-sparkling-12x355-575';
  const second = 'rcss-pc-sparkling-12x355-575';
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open();
  await site.showAllRanked.press('Enter');
  await expect(site.rankedRows).toHaveCount(9);
  expect((await site.rankedIds()).slice(5, 7)).toEqual([first, second]);
  await expect(site.rowRank(first)).toHaveText('Rank 6');
  await expect(site.rowRank(second)).toHaveText('Rank 6');
  await expect(site.priceRanks.nth(7)).toHaveText('Rank 8');
  await site.moreForRank(5).press('Enter');
  await expect(site.rowDetails).toContainText('Drive (estimate) 7–10 min, 4.17 km');
  await expect(site.offerRow(first)).toContainText('We use only the days both agree on.');
  await expect(site.rowDeal(first)).toHaveAttribute('href', '/deal/' + first, { timeout: 1600 });
  await site.rowExplain(first).press('Enter');
  await expect(site.scoreTotal).toHaveText('60 / 100');
  await page.keyboard.press('Escape');
  await expect(site.rowExplain(first)).toBeFocused();
  await site.rankedStore(5).press('Enter');
  await expect(site.dialog).toHaveAccessibleName(/No Frills/);
  await expect(site.dialog).toContainText('No Frills');
  await page.keyboard.press('Escape');
  await expect(site.rankedStore(5)).toBeFocused();
  await site.rowSave(first).press('Enter');
  await site.rowCompare(first).press('Enter');
  await expect(site.rowSave(first)).toHaveAccessibleName(/^Saved to/);
  await expect(site.rowCompare(first)).toHaveAttribute('aria-pressed', 'true');
  await site.moreForRank(6).press('Enter');
  await expect(site.rowSave(second)).toHaveAccessibleName(/^Add to/);
  await expect(site.rowCompare(second)).toHaveAttribute('aria-pressed', 'false');
  await site.rowDeal(first).press('Enter');
  await expect(page).toHaveURL('/deal/' + first);
});

// Traces to: L2-005.1, L2-007.1, L2-050.2 (part)
test('board summary counts the full catalog and announces the selected unit', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 1280, height: 720 });
  await site.open();
  await expect(site.coverage).toContainText('8 stores checked: 8 in Mississauga.');
  await expect(site.resultsHeading).toHaveClass(/heading-display/, { timeout: 1200 });
  await expect(site.resultsStatus).toHaveText('16 offers: 9 ranked, 7 unranked. Prices per L.');
  await site.unit('500 mL').click();
  await expect(site.resultsStatus).toHaveText('16 offers: 9 ranked, 7 unranked. Prices per 500 mL.');
  await page.setViewportSize({ width: 360, height: 640 });
  await expect(site.resultsHeading).toHaveCSS('font-size', '44px');
  await expect(site.resultsStatus).toBeVisible();
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-006.1 (part), L2-006.2 (part), L2-050.2 (part)
test('ranked grid separates store, evidence, amount and disclosure at tablet and desktop', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.firstGrid).toHaveCSS('display', 'grid', { timeout: 1200 });
  await expect(site.priceRanks.first()).toHaveText('Rank 1');
  await expect(site.rankedStore(0)).toContainText('Food Basics & Pharmacy');
  await expect(site.firstPack).toContainText('Selection Spring Water, $3.29 for 24 × 500 mL');
  await expect(site.firstEvidence).toContainText('Ends Dec 30');
  await expect(site.firstEvidence).toContainText('Checked Dec 27');
  await expect(site.firstSource).toHaveAttribute('href', /^https:\/\//);
  await expect(site.firstProof).toBeVisible();
  await expect(site.leadingPrice).toContainText('$0.27');
  for (const width of [768, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    await page.evaluate(() => document.fonts.ready);
    let right = 0;
    for (const part of [site.priceRanks.first(), site.firstPack, site.firstEvidence, site.leadingPrice, site.moreForRank(0)]) {
      const box = (await part.boundingBox())!;
      expect(box.x).toBeGreaterThan(right);
      right = box.x + box.width;
    }
    expect(right).toBeLessThanOrEqual(width);
    expect(await site.overflow()).toBe(0);
  }
});

// Traces to: L2-006.2, L2-006.9
test('every collapsed phone offer keeps its product, pack and proof in a single list', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.showAllRanked.click();
  await site.showAllUnranked.click();
  for (const width of [360, 576]) {
    await page.setViewportSize({ width, height: 740 });
    await page.evaluate(() => document.fonts.ready);
    const rows = await site.offerSummaries();
    expect(rows).toHaveLength(fixture.offers.length);
    let bottom = 0;
    for (const row of rows) {
      const offer = fixture.offers.find(item => item.id === row.id)!;
      expect(row.top).toBeGreaterThanOrEqual(bottom);
      bottom = row.bottom;
      expect(row.pack).toContain(offer.productName);
      expect(row.pack).toContain(`$${offer.price.toFixed(2)} for ${offer.advertisedUnit}`);
      expect(row.rank).toMatch(/^(Rank \d+|Unranked)$/);
      expect(row.store).toBeTruthy();
      expect(row.price).toMatch(/\$\d+\.\d\d\s*(?:per L|as sold)/);
      const end = offer.window && new Date(offer.window.to).toLocaleDateString('en-CA', {
        timeZone: 'UTC', month: 'short', day: 'numeric',
      });
      const evidence = end ? row.side : row.flag;
      expect(evidence).toContain(end ? 'Ends ' + end : 'Shelf price, confirm in store');
      expect(evidence).toContain('Checked Dec');
      expect(row.source).toBe(offer.sourceUrl);
      expect(row.proof).toBe(true);
    }
    expect(await site.overflow()).toBe(0);
    await expect(site.rowDetails).toHaveCount(0);
  }
});

// Traces to: L2-006.3, L2-035.4 (part)
test('expanded facts keep member terms, score and store controls together', async ({ page }) => {
  const site = new Site(page);
  const id = 'foodbasics-selection-spring-24x500-329';
  const terms = 'Test only · Use the membership card at checkout';
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.offers.find((offer: { id: string }) => offer.id === id).memberCondition = terms;
    await route.fulfill({ json });
  });
  await site.open();
  await site.moreForRank(0).press('Enter');
  await expect(site.expandedFacts).toContainText('Advertised $3.29 for 24 × 500 mL', { timeout: 1300 });
  await expect(site.expandedFacts).toContainText('One dollar buys 7.3 × 500 mL');
  await expect(site.expandedFacts).toContainText('Drive (estimate) 4–6 min, 1.77 km');
  await expect(site.rowDetails).toContainText(terms);
  await expect(site.detailScore).toHaveAccessibleName(/Il Sorso 98 of 100/);
  await site.detailScore.press('Enter');
  await expect(site.scoreTotal).toHaveText('98 / 100');
  await page.keyboard.press('Escape');
  await expect(site.detailScore).toBeFocused();
  await page.setViewportSize({ width: 360, height: 740 });
  await site.detailStore.press('Enter');
  await expect(site.dialog).toHaveAccessibleName(/Food Basics/);
  await page.keyboard.press('Escape');
  await expect(site.detailStore).toBeFocused();
  await expect(site.rowDeal(id)).toHaveAttribute('href', '/deal/' + id);
  await expect(site.rowSave(id)).toBeVisible();
  await expect(site.rowCompare(id)).toBeVisible();
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-006.3 (part), L2-020.2 (part), L2-047.2 (part)
test('store navigation does not take focus back from the next row action', async ({ page }) => {
  const site = new Site(page);
  const id = 'foodbasics-selection-spring-24x500-329';
  await site.open();
  await site.moreForRank(0).press('Enter');
  await site.detailStore.press('Enter');
  await expect(site.dialog).toBeVisible();
  await site.closeStoreAndFocusSave(id);
  await expect(site.dossierHost).toHaveCount(0);
  await expect(site.rowSave(id)).toBeFocused({ timeout: 1000 });
  await page.keyboard.press('Enter');
  await expect(site.rowSave(id)).toHaveAccessibleName(/^Saved to/);
});

// Traces to: L2-006.4, L2-006.5
test('shelf and unsized flags explain distinct omissions in the unranked list', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  const shelf = 'nofrills-shelf-spring-24x500-298';
  const unsized = 'nofrills-perrier-699';
  await expect(site.unrankedKey).toContainText('A shelf price', { timeout: 1200 });
  await expect(site.unrankedKey).toContainText('A pack with no size has no price per litre');
  await expect(site.rowFlags(shelf)).toHaveText('Shelf price, confirm in store. Checked Dec 24.');
  await expect(site.rowRank(shelf)).toHaveText('Unranked');
  await expect(site.rowAmount(shelf)).toHaveText('$0.25');
  await expect(site.rowScore(shelf)).toHaveCount(0);
  await site.showAllUnranked.click();
  await expect(site.rowFlags(unsized)).toHaveText('Pack size not given');
  await expect(site.rowRank(unsized)).toHaveText('Unranked');
  await expect(site.offerRow(unsized)).toContainText('as sold');
  await expect(site.waterTrack(unsized)).toHaveCount(0);
  await expect(site.rowScore(unsized)).toHaveCount(0);
});
