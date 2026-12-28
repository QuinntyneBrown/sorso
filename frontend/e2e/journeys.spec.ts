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
  await site.chip(/^Eska/).click();
  await expect(site.count).toHaveText('1 offer: 1 ranked, 0 unranked');
  await site.chip(/^Cans/).click();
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
  await site.chip(/^\+ Food Basics/).click();
  await site.chip(/^\+ Metro/).click();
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
  await expect(site.answer).toContainText('72 × 500 mL come to about $17.97');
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
        expect(await site.overflow()).toBeLessThanOrEqual(0);
        expect(await site.violations()).toEqual([]);
      });
    }
  }
}
