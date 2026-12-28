import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-001.1 (part), L2-002.1 (part), L2-002.5 (part)
test('shows the best buy of the week and points out a lower shelf price', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.title('Best Buy of the Week')).toBeVisible();
  await expect(site.hero).toContainText('Food Basics');
  await expect(site.hero).toContainText('$3.29 for 24 × 500 mL');
  await expect(site.shelfTip).toContainText('No Frills');
  await expect(site.shelfTip).toContainText('$2.98');
});

// Traces to: L2-008.1 (part), L2-008.4
test('switches every price to a 24-pack and keeps the choice', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.unit('24-pack').click();
  await expect(site.heroPrice).toHaveText('$3.29');
  await page.reload();
  await expect(site.heroPrice).toHaveText('$3.29');
});

// Traces to: L2-005.1, L2-018.3 (part), L2-044.2 (part)
test('filters by brand, and recovers when nothing matches', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  await site.brand.selectOption('eska');
  await expect(site.count).toHaveText('1 offer: 1 ranked, 0 unranked');
  await site.sentencePack.selectOption('cans');
  await expect(site.noMatches).toBeVisible();
  await site.clearFilters.click();
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
});

// Traces to: L2-001.6 (part), L2-030.4 (part)
test('hides a flyer price the moment it ends', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T00:01:00-05:00');
  await expect(site.title('No current still water deal')).toBeVisible();
  await expect(site.staleNotice).toBeHidden();
});

// Traces to: L2-030.4 (part)
test('says prices need checking after a week', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2027-01-05T12:00:00-05:00');
  await expect(site.staleNotice).toBeVisible();
});

// Traces to: L2-010.1 (part), L2-011.1 (part)
test('works out a typed price', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.calculate('5.39', '40', '500');
  await expect(site.truePrice).toHaveText('$0.27/L');
  await site.calculate('abc', '40', '500');
  await expect(site.alert).toContainText('Price: enter');
});

// Traces to: L2-024.1 (part), L2-025.2 (part)
test('compares two offers for the same amount of water', async ({ page }) => {
  const site = new Site(page);
  await site.open('/compare');
  await site.suggestion('foodbasics-selection-spring-24x500-329').click();
  await site.suggestion('metro-eska-spring-24x500-599').click();
  await expect(site.verdict).toContainText('$2.70 under Metro');
});

// Traces to: L2-020.3 (part), L2-021.3 (part)
test('opens a store, and explains a store with no price', async ({ page }) => {
  const site = new Site(page);
  await site.open('/store/costco-dundas-e');
  await expect(site.dialog).toContainText('No current Ontario price was found');
});

// Traces to: L2-061.4 (part)
test('answers a question about cases', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('How much for 3 cases of Eska?');
  await expect(site.answer).toContainText('3 packs of Eska Spring Water at Metro');
  await expect(site.answer).toContainText('72 × 500 mL');
  await expect(site.answer).toContainText('$17.97 total');
});

// Traces to: L2-061.9
test('says what it does not have instead of naming something else', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  const asks: [question: string, reply: string][] = [
    ['Any Fiji on sale?', 'I have no price for Fiji near L5A 4E6.'],
    ['cheapest water at Sobeys', 'I have no price at Sobeys near L5A 4E6.'],
    ['cheapest distilled water', 'I have no price for distilled water near L5A 4E6.'],
    ['cheapest purified water', 'I couldn’t find a current flyer price for purified water near L5A 4E6.'],
    ['How do I fix my water heater?', 'I can help with local water prices'],
    ['Is tap water safe in Mississauga?', 'Tap water in Mississauga is tested, and the Region of Peel publishes the results.'],
  ];
  for (const [i, [question, reply]] of asks.entries()) {
    await site.ask(question);
    await expect(site.answer).toHaveCount(i + 1);
    await expect(site.answer.nth(i)).toContainText(reply);
    // No offer is named in any of these replies.
    await expect(site.answer.nth(i).getByRole('link', { name: /Checked|Verified/ })).toHaveCount(0);
    await expect(site.answer.nth(i)).not.toContainText('$');
  }
  await site.answer.last().getByRole('link', { name: 'Read it in the Guide' }).click();
  await expect(site.page.getByRole('heading', { name: 'Once it is home' })).toBeFocused();
});

// Traces to: L2-019.4, L2-035.1 (part), L2-035.2 (part)
test('lists the lowest current price of each store, and says when it is a shelf price', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#radar');
  // In the order listed: closest by road first.
  const stores: [name: string, price: string | null, km: string, drive: string, seen: 'flyer' | 'shelf' | 'none'][] = [
    ['FreshCo', '$0.83', '1.50', '3–5', 'shelf'],
    ['Food Basics & Pharmacy', '$0.27', '1.77', '4–6', 'flyer'],
    ['Metro', '$0.50', '3.51', '6–9', 'flyer'],
    ['Loblaws', '$0.33', '4.00', '8–11', 'shelf'],
    ["Vito's No Frills", '$0.25', '4.17', '7–10', 'shelf'],
    ['Real Canadian Superstore', '$0.27', '4.66', '7–11', 'shelf'],
    ['Walmart Supercentre', '$0.29', '4.94', '8–12', 'shelf'],
    ['Costco Wholesale', null, '6.11', '9–14', 'none'],
  ];
  await expect(site.radarRows).toHaveCount(stores.length);
  for (const [i, [name, price, km, drive, seen]] of stores.entries()) {
    const row = site.radarRows.nth(i);
    await expect(row).toContainText(`${i + 1}. ${name}`);
    await expect(row).toContainText(price ? `${price}per L` : 'No current price');
    await expect(row).toContainText(`${km} km · ${drive} min drive (estimate)`);
    await expect(row.getByRole('link', { name: /^Directions to / })).toBeVisible();
    if (seen === 'shelf') await expect(row).toContainText('Shelf price, confirm in store');
    else await expect(row).not.toContainText('Shelf price');
  }
  // The map says the same, and the flyer best buy does not claim to beat the shelf price below it.
  await expect(site.radarPin("Vito's No Frills")).toHaveAccessibleName(/\$0\.25 per L, .*, shelf price/);
  await expect(site.radarBest).toContainText('lowest still water on a flyer');
  await site.unit('24-pack').click();
  await expect(site.radarRows.nth(4)).toContainText('$2.98');
  await expect(site.radarRows.nth(5)).toContainText('$3.29');
  await expect(site.radarRows.nth(5)).toContainText('Shelf price, confirm in store');
});

const PAGES = ['/', '/guide', '/chat', '/compare', '/lista', '/deal/foodbasics-selection-spring-24x500-329', '/nowhere'];

for (const theme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    for (const path of PAGES) {
      // Traces to: L2-048.1 (part), L2-051.1 (part), L2-057.1 (part)
      test(`${path} is accessible and fits at ${width}px in the ${theme} theme`, async ({ page, guard }) => {
        const site = new Site(page);
        // The host answers an unknown address with 404, and the browser says so.
        if (path === '/nowhere') guard.allow(/^console error: .*status of 404.*\/nowhere\)$/);
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
        // Tall enough that the fixed tab bar does not lie over the hero's links, which axe reads as small targets.
        await page.setViewportSize({ width, height: 1400 });
        await site.open(path);
        await expect(site.heading).toBeVisible();
        await site.settle();
        if (path === '/') {
          // Include the calculator and radar even though they load below the fold.
          await site.revealRadar();
          await site.revealCalculator();
          await site.heading.scrollIntoViewIfNeeded();
          await site.settle();
        }
        expect(await site.overflow()).toBeLessThanOrEqual(0);
        expect(await site.violations()).toEqual([]);
      });
    }
  }
}
