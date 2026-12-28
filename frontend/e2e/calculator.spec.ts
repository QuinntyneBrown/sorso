import { expect, test } from './guard';
import { Site } from './pages/site.page';
import fixture from './fixtures/catalog.source.json';

// Traces to: L2-005.4 (part), L2-010.4
test('regional calculator examples keep their own evidence and a local comparison', async ({ page }) => {
  const site = new Site(page);
  await site.markRegional('metro-iona');
  await site.open();
  await expect(site.heroStore).toContainText('Food Basics');
  await site.revealCalculator();
  const store = 'Metro (Outside Mississauga)';
  await expect(site.exampleButtons).toHaveAccessibleName(store + ' 12 × 355 mL cans', { timeout: 1500 });
  await site.exampleButtons.press('Enter');
  await expect(site.stickerPrice).toHaveValue('6.49');
  await expect(site.packVolume).toHaveValue('4260');
  await expect(site.exampleSource).toContainText('Example from ' + store + ', checked on Dec 27, 2026.');
  await expect(site.exampleLink).toHaveAccessibleName('Source for Selection Sparkling Water at ' + store);
  await expect(site.exampleLink).toHaveAttribute('href', 'https://www.flyerdeals.ca/specials/water');
  await expect(site.stickerVerdict).toContainText('$3.29 at Food Basics & Pharmacy');
});


// Traces to: L2-010.1 (part), L2-011.2
test('a new calculator sentence starts with the price and a quiet prompt', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.revealCalculator();
  await expect(site.priceSentence).toContainText('It costs $', { timeout: 1500 });
  await expect(site.stickerPrice).toHaveAccessibleName('Price ($)');
  await expect(site.stickerPrice).toHaveValue('');
  await expect(site.stickerPrice).toHaveAttribute('inputmode', 'decimal');
  await expect(site.stickerPrice).toHaveAttribute('placeholder', '0.00');
  await expect(site.stickerPrice).not.toHaveAttribute('aria-invalid', 'true');
  await expect(site.stickerBasis).toHaveText('I only know the total volume');
  await expect(site.stickerPrompt).toContainText('Enter a price');
  await expect(site.calculatorErrors).toHaveCount(0);
  await expect(site.truePrice).toHaveCount(0);
});


// Traces to: L2-010.1, L2-010.2
test('the price sentence switches from a bottle count to one total volume and back', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await expect(site.priceSentence).toContainText('bottles or cans of', { timeout: 1600 });
  await expect(site.bottleCount).toHaveValue('24');
  await expect(site.eachVolume).toHaveValue('500');
  await site.calculate('5.39', '40', '500');
  await expect(site.truePrice).toHaveText('$0.27/L');
  await expect(site.stickerMaths).toContainText('$5.39 ÷ (40 × 500 mL) × 1000 = $0.27');
  await expect(site.stickerMaths).toContainText('$0.13');
  await expect(site.stickerMaths).toContainText('$3.23');
  await site.stickerBasis.press('Enter');
  await expect(site.stickerBasis).toBeFocused();
  await expect(site.bottleCount).toHaveCount(0);
  await expect(site.eachVolume).toHaveCount(0);
  await expect(site.packVolume).toHaveValue('500');
  await expect(site.priceSentence).toContainText('for a total of');
  await site.stickerPrice.fill('1.25');
  await site.packVolume.fill('1000');
  await expect(site.truePrice).toHaveText('$1.25/L');
  await expect(site.stickerMaths).toContainText('$1.25 ÷ 1000 mL × 1000 = $1.25');
  await expect(site.stickerMaths).toContainText('$15.00');
  await site.stickerBasis.press('Space');
  await expect(site.bottleCount).toHaveValue('40');
  await expect(site.eachVolume).toHaveValue('1000');
  await expect(site.truePrice).toHaveText('$0.03/L');
});


// Traces to: L2-010.1, L2-010.2, L2-010.3
test('the written case difference states less, equal and more in dollars and percent', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.calculate('3.29', '24', '500');
  await expect(site.stickerVerdict).toContainText('$0.00 (0.0%)', { timeout: 1500 });
  await expect(site.stickerVerdict).toContainText('the same as');
  await site.calculate('5.39', '40', '500');
  await expect(site.stickerVerdict).toContainText('$0.06 (1.8%) less than');
  await expect(site.stickerVerdict).toContainText('$3.29 at Food Basics & Pharmacy');
  await expect(site.stickerMaths).toContainText('$0.13 for a 500 mL bottle');
  await expect(site.stickerMaths).toContainText('$3.23 for 24 × 500 mL');
  await site.stickerBasis.click();
  await site.stickerPrice.fill('1.25');
  await site.packVolume.fill('1000');
  await expect(site.stickerVerdict).toContainText('$11.71 (355.9%) more than');
  await expect(site.stickerMaths).toContainText('$15.00 for 24 × 500 mL');
});

// Traces to: L2-010.1 (part), L2-010.3 (part)
test('a sticker calculation without a current winner omits the comparison', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator', '2027-01-15T12:00:00-05:00');
  await site.calculate('5.39', '40', '500');
  await expect(site.truePrice).toHaveText('$0.27/L');
  await expect(site.stickerMaths).toContainText('$3.23');
  await expect(site.stickerVerdict).toHaveCount(0);
  await expect(site.stickerShelves).toHaveCount(0);
  await expect(site.calculatorRegion).toContainText('There is no current Best Buy to compare it with.', { timeout: 1500 });
});


// Traces to: L2-010.3 (part), L2-062.2 (part)
test('a valid sticker moves the water and states the volume one dollar buys', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const site = new Site(page);
  await site.open('/#calculator');
  await site.revealCalculator();
  await expect(site.stickerTank).toHaveCount(0);
  await site.calculate('5.39', '40', '500');
  await expect(site.stickerLevel).toContainText('One dollar buys 3.71 L here.', { timeout: 1500 });
  await expect(site.stickerTank).toBeVisible();
  await expect(site.stickerBenchmark).toHaveText('3.65 L, the Best Buy');
  const before = (await site.stickerWater.boundingBox())!.height;
  await site.calculate('1.25', '1', '1000');
  await expect(site.stickerLevel).toContainText('One dollar buys 800 mL here.');
  expect((await site.stickerWater.boundingBox())!.height).toBeLessThan(before / 3);
  await site.stickerPrice.fill('0');
  await expect(site.stickerTank).toHaveCount(0);
  await expect(site.stickerLevel).toHaveCount(0);
});


// Traces to: L2-010.4
test('a preset owns its listing until a shopper edits the sticker', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.revealCalculator();
  await expect(site.stickerExamples).toHaveCount(2, { timeout: 1500 });
  const ids = ['rcss-pc-sparkling-1l-125', 'metro-selection-sparkling-12x355-649'];
  for (const [i, id] of ids.entries()) {
    const offer = fixture.offers.find(row => row.id === id)!;
    const choice = site.stickerExamples.nth(i);
    await choice.press('Enter');
    await expect(choice).toHaveAttribute('aria-pressed', 'true');
    await expect(site.stickerPrice).toHaveValue(offer.price.toFixed(2));
    await expect(site.packVolume).toHaveValue(String(offer.volumeMl!.min));
    await expect(site.exampleSource).toContainText('checked on Dec 27, 2026');
    await expect(site.exampleLink).toHaveAttribute('href', offer.sourceUrl);
    await expect(site.exampleLink).toHaveAttribute('rel', 'noopener noreferrer');
    await site.stickerPrice.fill('7.50');
    await expect(choice).toHaveAttribute('aria-pressed', 'false');
    await expect(site.exampleSource).toHaveCount(0);
    await site.stickerPrice.fill(offer.price.toFixed(2));
    await expect(site.exampleSource).toHaveCount(0);
  }
});


// Traces to: L2-010.6, L2-011.2
test('keyboard reset clears presets and invalid entries then focuses price', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.revealCalculator();
  for (const key of ['Enter', 'Space']) {
    if (key === 'Enter') {
      await site.exampleButtons.click();
      await expect(site.exampleSource).toBeVisible();
    } else {
      await site.calculate('bad', '0', '-1');
      await expect(site.calculatorErrors).toHaveCount(3);
    }
    await site.resetSticker.press(key);
    await expect(site.stickerPrice).toBeFocused({ timeout: 1500 });
    for (const field of [site.stickerPrice, site.bottleCount, site.eachVolume]) {
      await expect(field).toHaveValue('');
      await expect(field).not.toHaveAttribute('aria-invalid', 'true');
    }
    for (const gone of [site.calculatorErrors, site.exampleSource, site.stickerTank, site.truePrice]) {
      await expect(gone).toHaveCount(0);
    }
    await expect(site.stickerPrompt).toContainText('Enter a price');
  }
});


// Traces to: L2-011.1, L2-011.2, L2-011.3
test('each invalid sticker field describes only its own range until corrected', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.calculate('5,39', '1.5', '500,5');
  await expect(site.truePrice).toHaveCount(0);
  await expect(site.calculatorErrors).toHaveCount(3);
  const fields = [
    [site.stickerPrice, 'price', 'Price: enter 0.01 to 10000.00, using a dot and at most two decimals.', '5.39'],
    [site.bottleCount, 'count', 'Number of bottles: enter a whole number from 1 to 100.', '40'],
    [site.eachVolume, 'ml', 'Volume: enter 1 to 100000 mL. Use a dot for decimals.', '500'],
  ] as const;
  for (const [field, id, reason, value] of fields) {
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAttribute('aria-describedby', 'calc-' + id + '-error');
    await expect(field).toHaveAccessibleDescription(reason, { timeout: 1500 });
    await field.fill(value);
    await expect(field).not.toHaveAttribute('aria-invalid', 'true');
    await expect(field).not.toHaveAttribute('aria-describedby');
    if (id !== 'ml') await expect(site.truePrice).toHaveCount(0);
  }
  await expect(site.calculatorErrors).toHaveCount(0);
  await expect(site.truePrice).toHaveText('$0.27/L');
});


// Traces to: L2-011.1, L2-011.3, L2-011.4
test('the calculator accepts the exact limits and rejects neighbouring values', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.calculate('1.25', '1', '1000');
  const bounds = [
    [site.stickerPrice, '0.01', '10000.00', ['0', '10000.01', '1.001', '1,25', '-2', 'abc']],
    [site.bottleCount, '1', '100', ['0', '101', '2.5', '1.0', '-1', 'cans']],
    [site.eachVolume, '1', '100000', ['0.99', '100000.01', '0', '1,5', '-1', 'mL']],
  ] as const;
  for (const [field, low, high, invalid] of bounds) {
    for (const valid of [low, high]) {
      await field.fill(valid);
      await expect(site.truePrice).toBeVisible({ timeout: 1600 });
      await expect(site.calculatorErrors).toHaveCount(0);
    }
    for (const value of invalid) {
      await field.fill(value);
      await expect(field).toHaveAttribute('aria-invalid', 'true');
      await expect(site.calculatorErrors).toHaveCount(1);
      await expect(site.truePrice).toHaveCount(0);
      await expect(site.stickerTank).toHaveCount(0);
    }
    await field.fill(low);
    await expect(site.truePrice).toBeVisible();
  }
  await site.calculate('  $1.25  ', '1', '1000');
  await expect(site.truePrice).toHaveText('$1.25/L');
  await site.stickerBasis.click();
  await site.packVolume.fill('100000.01');
  await expect(site.packVolume).toHaveAttribute('aria-invalid', 'true');
  await expect(site.truePrice).toHaveCount(0);
  await site.packVolume.fill('100000');
  await expect(site.truePrice).toHaveText('$0.01/L');
});

// Traces to: L2-011.5
test('pasted markup stays literal in each calculator input', async ({ page }) => {
  const site = new Site(page);
  const markup = '<img data-sticker-probe src="data:," onerror="document.body.dataset.stickerProbe=1">';
  await site.open('/#calculator');
  await site.calculate('3.29', '24', '500');
  for (const field of [site.stickerPrice, site.bottleCount, site.eachVolume]) {
    const previous = await field.inputValue();
    await field.fill(markup);
    await expect(field).toHaveValue(markup);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(site.truePrice).toHaveCount(0);
    await expect(site.stickerMarkup).toHaveCount(0);
    await field.fill(previous);
    await expect(site.truePrice).toHaveText('$0.27/L');
  }
  await expect(site.stickerMarkup).toHaveCount(0);
});


// Traces to: L2-010.5
test('price, count and volume each update the sticker within 100 ms without submitting', async ({ page }) => {
  const site = new Site(page);
  // Fix the catalog date only. Keep the browser's monotonic clock live.
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  await page.goto('/#calculator');
  await site.calculate('3.29', '24', '500');
  await expect(site.truePrice).toHaveText('$0.27/L', { timeout: 1600 });
  await site.watchStickerChanges();
  const requests: string[] = [];
  page.on('request', request => requests.push(request.url()));
  for (const [field, value, price] of [
    [site.stickerPrice, '6', '$0.50/L'],
    [site.bottleCount, '12', '$1.00/L'],
    [site.eachVolume, '250', '$2.00/L'],
  ] as const) {
    await field.fill(value);
    await expect(site.truePrice).toHaveText(price);
  }
  const { samples, submissions } = await site.stickerMeasurements();
  expect(samples.map(sample => sample.price)).toEqual(['$0.50/L', '$1.00/L', '$2.00/L']);
  for (const sample of samples) expect(sample.elapsed, sample.price).toBeLessThanOrEqual(100);
  expect(submissions).toBe(0);
  expect(requests).toEqual([]);
});


for (const width of [360, 575]) {
  // Traces to: L2-010.7, L2-011.1 (part)
  test('the calculator fits both bases and puts the result before examples at ' + width, async ({ page }) => {
    const site = new Site(page);
    await page.setViewportSize({ width, height: 760 });
    await site.open('/#calculator');
    await site.calculate('10000.00', '100', '100000');
    await expect(site.truePrice).toHaveText('$1.00/L');
    const check = async (fields: number) => {
      await expect(site.stickerInputs).toHaveCount(fields);
      const geometry = await site.stickerGeometry();
      expect(geometry.targets).toHaveLength(fields);
      expect(Math.min(...geometry.targets)).toBeGreaterThanOrEqual(44);
      expect(geometry.fits).toBe(true);
      expect(geometry.resultsFirst).toBe(true);
      expect(await site.overflow()).toBe(0);
    };
    await check(3);
    await site.stickerBasis.press('Enter');
    await site.packVolume.fill('1');
    await expect(site.truePrice).toHaveText('$10,000,000.00/L');
    await check(2);
    await site.stickerPrice.fill('3,29');
    await site.packVolume.fill('-1');
    await expect(site.calculatorErrors).toHaveCount(2);
    await check(2);
    await site.stickerBasis.press('Enter');
    await site.bottleCount.fill('0');
    await expect(site.calculatorErrors).toHaveCount(3);
    await check(3);
  });
}


// Traces to: L2-035.5 (part), L2-001.5, L2-010.3 (part)
test('a sticker verdict names cheaper and tied chain listings without changing the winner', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await site.open('/#calculator');
  await site.calculate('5.39', '40', '500');
  await expect(site.stickerVerdict).toContainText('$0.06 (1.8%) less than');
  await expect(site.stickerShelves).toHaveCount(2, { timeout: 1600 });
  for (const [index, who, comparison, amount] of [
    [0, 'No Frills', 'may be lower', '$2.98'],
    [1, 'Real Canadian Superstore', 'may match it', '$3.29'],
  ] as const) {
    const note = site.stickerShelves.nth(index);
    await expect(note).toContainText(who + ' ' + comparison + '.');
    await expect(note).toContainText('Listed ' + amount + ' for 24 × 500 mL');
    await expect(note).toContainText('Shelf price, confirm in store.');
    await expect(note).toContainText('This store may charge a different price.');
    await expect(note).toContainText('Checked on Dec 24, 2026');
    await expect(site.shelfSource(index)).toHaveAccessibleName(new RegExp(who));
    await expect(site.shelfSource(index)).toHaveAttribute('href', 'https://grocerypulse.ca/city/toronto/product/bottled-water-24-pack-500ml');
  }
  await site.stickerPrice.fill('1.00');
  await expect(site.stickerShelves).toHaveCount(2);
  expect(await site.overflow()).toBe(0);
  await site.resetSticker.press('Enter');
  await expect(site.stickerShelves).toHaveCount(0);
});
