import { expect, test } from './guard';
import { Site } from './pages/site.page';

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
