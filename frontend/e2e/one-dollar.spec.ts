import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-062.1, L2-062.4, L2-029.1 (part)
test('one dollar compares only the two still flyers and links to each source', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.dollar).toContainText('One dollar buys 7.3 bottles.');
  await expect(site.dollar).toContainText('4.0 and you are done at Metro.');
  await expect(site.dollar).toContainText('3.3 more at Food Basics & Pharmacy.');
  await expect(site.dollar).toContainText('Counted in 500 mL bottles, from flyer prices.');
  await expect(site.dollar).not.toContainText('No Frills');
  await expect(site.dollarSources).toHaveCount(2);
  await expect(site.dollarSources.first()).toHaveAttribute('href', /\/metro\/.*73529641/);
  await expect(site.dollarSources.last()).toHaveAttribute('href', /\/food-basics\/.*73528669/);
});

// Traces to: L2-062.3
test('one dollar needs one current still flyer and only compares two', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((offer: { id: string }) => offer.id !== 'metro-eska-spring-24x500-599');
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.dollar).toContainText('7.3 at Food Basics & Pharmacy.');
  await expect(site.dollar).not.toContainText('more');
  await expect(site.dollarSources).toHaveCount(1);
  await page.clock.fastForward(4 * 86_400_000);
  await expect(site.title('No current still water deal')).toBeVisible();
  await expect(site.dollar).toHaveCount(0);
});

// Traces to: L2-062.2, L2-047.5 (part)
test('the last bottle is three tenths full and the groups have text equivalents', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  await expect(site.bottles).toHaveCount(8);
  await expect(site.bottleGroups).toHaveCount(2);
  await expect(site.bottleGroups.first()).toHaveAccessibleName('4.0 bottles');
  await expect(site.bottleGroups.last()).toHaveAccessibleName('3.3 bottles');
  await expect(site.bottleFill).toHaveAttribute('height', '180');
  await expect(site.bottleFill).toHaveAttribute('y', '420');
});
