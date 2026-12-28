import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-044.3, L2-030.1 (part), L2-030.4 (part)
test('no current offers gives the last check and can reveal every old price', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await site.open('/', '2027-01-07T12:00:00-05:00');
  await expect(site.noCurrent).toContainText('Last checked Dec 27, 2026.', { timeout: 2000 });
  await expect(site.noMatches).toHaveCount(0);
  await expect(site.count).not.toContainText('0 offers');
  await expect(site.staleNotice).toBeVisible();
  await expect(site.lapsedToggle).toHaveText('Show 16 expired and stale offers');
  await expect(site.lapsedList).toHaveCount(0);
  await site.lapsedToggle.press('Enter');
  await expect(site.lapsedToggle).toHaveAttribute('aria-expanded', 'true');
  await expect(site.lapsedRows).toHaveCount(16);
  await site.lapsedToggle.press('Enter');
  await expect(site.lapsedList).toHaveCount(0);
  await expect(site.lapsedToggle).toBeFocused();
});

// Traces to: L2-030.1, L2-030.2, L2-030.3
test('each of the ten lapsed prices has a dated warning and no score or rank', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T12:00:00-05:00');
  await expect(site.lapsedToggle).toHaveText('Show 10 expired and stale offers');
  await expect(site.lapsedRows).toHaveCount(0);
  await site.lapsedToggle.click();
  await expect(site.lapsedRows).toHaveCount(10);
  const labels = await site.lapsedBadges.allTextContents();
  expect(labels.map((s) => s.trim()).sort()).toEqual([...Array(9).fill('Expired Dec 30'), 'Stale — checked Dec 23, 2026']);
  await expect(site.lapsedIcons).toHaveCount(10);
  await expect(site.lapsedRanks).toHaveText(Array(10).fill('Unranked'));
  await expect(site.lapsedScores).toHaveCount(0);
  await expect(site.offerRow('metro-eska-spring-24x500-599')).toContainText('Expired Dec 30');
  await expect(site.offerRow('metro-irresistible-sparkling-6x1l-549')).toContainText('Ends Jan 6');
});

// Traces to: L2-033.1 (part), L2-033.2 (part), L2-033.5
test('the open page moves old prices at Toronto midnight without reloading', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-30T23:59:30-05:00');
  await site.showAllUnranked.click();
  const shelf = site.offerRow('walmart-shelf-water-24x500-348');
  const flyer = site.offerRow('foodbasics-selection-spring-24x500-329');
  await page.clock.pauseAt(new Date('2026-12-31T04:59:59Z'));
  await expect(shelf).toContainText('Shelf price, confirm in store');
  await expect(flyer).toContainText('Ends tonight');
  await expect(site.lapsedToggle).toHaveCount(0);
  const navigations: string[] = [];
  page.on('framenavigated', frame => navigations.push(frame.url()));
  await page.clock.runFor(2000);
  await expect(site.lapsedToggle).toHaveText('Show 10 expired and stale offers', { timeout: 1800 });
  await expect(shelf).toHaveCount(0);
  await expect(flyer).toHaveCount(0);
  await page.clock.resume();
  await site.lapsedToggle.press('Enter');
  await expect(shelf).toContainText('Stale — checked Dec 23, 2026');
  await expect(flyer).toContainText('Expired Dec 30');
  expect(navigations).toEqual([]);
});
