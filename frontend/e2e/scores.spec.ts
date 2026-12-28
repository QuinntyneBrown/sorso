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
      await expect(site.scoreTotal).toHaveText('98 / 100');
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
  await expect(site.scoreTotal).toHaveCount(0);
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
