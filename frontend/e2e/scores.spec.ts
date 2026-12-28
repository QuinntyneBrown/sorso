import { expect, test } from './guard';
import { Site } from './pages/site.page';

const still = 'foodbasics-selection-spring-24x500-329';
const sparkling = 'foodbasics-irresistible-sparkling-6x1l-444';
const shelf = 'nofrills-shelf-spring-24x500-298';

// Traces to: L2-013.3
test('score explanations describe value without judging taste or quality', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  for (const id of [still, sparkling, shelf]) {
    await (id === shelf ? site.rowNotRated(id) : site.rowExplain(id)).click();
    await expect(site.dialog).toBeVisible();
    if (id === shelf) await expect(site.dialog).toContainText('Not rated');
    else {
      await expect(site.scoreTotal).toHaveText('98 of 100');
      for (const label of ['Price', 'Proximity', 'Freshness of check']) await expect(site.dialog).toContainText(label);
    }
    const explanation = (await site.dialog.innerText()).replace('Taste is yours to judge.', '');
    expect(explanation).not.toMatch(/\b(tast\w*|quality|purity|flavou?r\w*)\b/i);
    await page.keyboard.press('Escape');
    await expect(site.dialog).toHaveCount(0);
  }
});

async function unrated(site: Site, id: string, reason: string) {
  const button = site.rowNotRated(id);
  await expect(button).toBeVisible();
  await expect(button).toContainText('Not rated');
  await expect(site.rowScore(id)).toHaveCount(0);
  await button.click();
  await expect(site.dialog).toContainText('This offer has no score because ' + reason + '.');
  await expect(site.unratedHeading).toBeVisible({ timeout: 1400 });
  await expect(site.unratedReason).toHaveText('This offer has no score because ' + reason + '.');
  await expect(site.scoreTotal).toHaveCount(0);
  await expect(site.scoreBars).toHaveCount(0);
  await expect(site.scoreValues).toHaveCount(0);
  await expect(site.scoreWeights).toHaveCount(0);
  await site.page.keyboard.press('Escape');
  await expect(button).toBeFocused();
}

// Traces to: L2-014.3, L2-015.4
test('an unrated row explains shelf, unsized, upcoming, stale and expired prices', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    const flyer = json.offers.find((offer: { id: string }) => offer.id === still);
    flyer.window.from = flyer.window.to;
    await route.fulfill({ json });
  });
  await site.open();
  await site.showAllUnranked.click();
  await unrated(site, shelf, 'it is a shelf price for the chain, not a flyer price at this store');
  await unrated(site, 'foodbasics-sanpellegrino-perrier-899', 'the listing gives no pack size');
  await site.upcomingToggle.click();
  await unrated(site, still, 'the flyer has not started');
  await page.clock.fastForward(4 * 24 * 60 * 60 * 1000);
  await site.lapsedToggle.click();
  await unrated(site, 'walmart-shelf-water-24x500-348', 'the price is stale');
  await unrated(site, still, 'the flyer has expired');
});

for (const timezoneId of ['America/Toronto', 'Asia/Tokyo']) {
  test.describe(timezoneId, () => {
    test.use({ timezoneId });
    // Traces to: L2-014.4
    test('all nine scores survive changing device zone and record order', async ({ page }) => {
      const site = new Site(page);
      const expected = {
        [still]: '98', [sparkling]: '98',
        'metro-eska-spring-24x500-599': '36',
        'metro-irresistible-sparkling-6x1l-549': '86',
        'rcss-pc-sparkling-1l-125': '74',
        'nofrills-pc-sparkling-12x355-575': '60',
        'rcss-pc-sparkling-12x355-575': '59',
        'metro-selection-sparkling-12x355-649': '46',
        'rcss-perrier-750': '34',
      };
      await page.clock.setFixedTime(new Date('2026-12-27T17:00:00Z'));
      for (const reverse of [false, true]) {
        if (reverse) await page.route('**/data/catalog.*.json', async route => {
          const json = await (await route.fetch()).json();
          json.offers.reverse();
          json.stores.reverse();
          await route.fulfill({ json });
        });
        await page.goto('/');
        await site.showAllRanked.click();
        await expect(site.rankedRows).toHaveCount(9);
        for (const [id, score] of Object.entries(expected)) await expect(site.rowScore(id), id).toHaveText(score);
      }
    });
  });
}

// Traces to: L2-015.3
test('the offer score names its own water group and explains all three components', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  for (const [id, product, group, total, values] of [
    [still, 'Selection Spring Water', 'still waters', '98', ['100', '91.2', '100']],
    [sparkling, 'Irresistible Sparkling Spring Water', 'sparkling waters', '98', ['100', '91.2', '100']],
    ['metro-eska-spring-24x500-599', 'Eska Spring Water', 'still waters', '36', ['0', '82.5', '100']],
  ] as const) {
    await site.rowExplain(id).press('Enter');
    await expect(site.dialog).toContainText('Still and sparkling water are scored apart.', { timeout: 1200 });
    await expect(site.dialog).toContainText(product);
    await expect(site.dialog).toContainText(group);
    await expect(site.scoreTotal).toHaveText(total + ' of 100');
    await expect(site.scoreWeights).toHaveText(['60%', '25%', '15%']);
    await expect(site.scoreValues).toHaveText([...values]);
    await site.closeDialog.press('Enter');
    await expect(site.rowExplain(id)).toBeFocused();
  }
});

// Traces to: L2-015.3, L2-048.3 (part)
test('score meters fit beside long captions and the close control stays reachable', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 640 });
    await site.heroScore.press('Enter');
    await expect(site.scoreBars).toHaveCount(3, { timeout: 1400 });
    await expect(site.scoreFigures).toHaveCSS('font-size', '104px');
    await expect(site.scoreBars.first()).toHaveCSS('height', '14px');
    await expect(site.scoreCaptions).toHaveText([
      'Cheaper than 1 of 1 other still waters, 0 tied', '1.77 km drive from L5A 4E6', 'Checked today',
    ]);
    const fractions = await site.scoreBarFractions();
    for (const [i, fraction] of [1, 0.912, 1].entries()) expect(fractions[i]).toBeCloseTo(fraction, 3);
    await expect(site.closeDialog).toBeFocused();
    await expect(site.closeDialog).toBeInViewport({ ratio: 1 });
    const box = (await site.dialog.boundingBox())!;
    expect(box.width).toBe(width === 360 ? 360 : 620);
    expect(await site.dialogOverflow()).toBe(0);
    await site.scoreCaptions.last().scrollIntoViewIfNeeded();
    await expect(site.closeDialog).toBeInViewport({ ratio: 1 });
    await site.closeDialog.press('Enter');
    await expect(site.heroScore).toBeFocused();
  }
});
