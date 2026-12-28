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

// Traces to: L2-033.6
test('a future flyer appears only under Starting soon and cannot change the median', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 740 });
  let future = 'foodbasics-selection-spring-24x500-329';
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    const flyer = json.offers.find((offer: { id: string }) => offer.id === future);
    flyer.window.from = flyer.window.to;
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.heroStore).toContainText('Metro');
  await expect(site.upcomingToggle).toHaveText('Show 1 offer starting soon', { timeout: 1800 });
  await expect(site.upcomingToggle).toHaveAttribute('aria-expanded', 'false');
  await expect(site.offerRow(future)).toHaveCount(0);
  await site.upcomingToggle.press('Enter');
  await expect(site.upcomingToggle).toHaveAttribute('aria-expanded', 'true');
  await expect(site.upcomingHeading).toBeVisible();
  await expect(site.upcomingList).toContainText('Starts Dec 30');
  await expect(site.rowFlags(future)).toHaveText('Starts Dec 30', { timeout: 1500 });
  await expect(site.rowFlags(future)).toHaveCSS('border-top-style', 'dashed');
  await expect(site.offerRow(future)).toHaveCount(1);
  await expect(site.rowRank(future)).toHaveText('Unranked');
  await expect(site.rowScore(future)).toHaveCount(0);
  await expect(site.waterTrack(future)).toHaveCount(0);
  await site.upcomingToggle.press('Enter');
  await expect(site.upcomingList).toHaveCount(0);
  await expect(site.upcomingToggle).toBeFocused();

  future = 'metro-eska-spring-24x500-599';
  await page.reload();
  await expect(site.heroStore).toContainText('Food Basics');
  await expect(site.heroSaving).toContainText('2.8% below the usual $3.39');
  await expect(site.heroSaving).toContainText('the middle of 6 still water prices');
});

// Traces to: L2-033.3
test('an older Metro flyer keeps its check date and rank through its last day', async ({ page }) => {
  const site = new Site(page);
  const id = 'metro-irresistible-sparkling-6x1l-549';
  await site.open('/', '2027-01-04T12:00:00-05:00');
  await expect(site.offerRow(id)).toContainText('Ends Jan 6');
  await expect(site.offerRow(id)).toContainText('Checked Dec 27, 2026 · 8 days ago', { timeout: 1500 });
  await expect(site.rowRank(id)).toHaveText('Rank 1');
  await page.clock.fastForward(2 * 86_400_000);
  await expect(site.offerRow(id)).toContainText('Ends tonight');
  await expect(site.offerRow(id)).toContainText('Checked Dec 27, 2026 · 10 days ago');
  await expect(site.rowRank(id)).toHaveText('Rank 1');
});

for (const timezoneId of ['America/Toronto', 'Asia/Tokyo', 'UTC', 'America/Vancouver']) {
  test.describe(timezoneId, () => {
    test.use({ timezoneId });

    // Traces to: L2-032.4, L2-014.2, L2-014.4 (part)
    test('the Toronto market at one instant is independent of the device zone', async ({ page }) => {
      const site = new Site(page);
      await page.clock.setFixedTime(new Date('2026-12-31T04:59:30Z'));
      await page.goto('/');
      await expect(site.heroStore).toContainText('Food Basics', { timeout: 1700 });
      await expect(site.heroCountdown).toHaveText('Ends tonight (Dec 30), 1 minute left.');
      await expect(site.heroSaving).toContainText('5.5% below the usual $3.48');
      await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
      await expect(site.offerRow('foodbasics-selection-spring-24x500-329')).toContainText('Ends tonight');
      await expect(site.rowScore('foodbasics-selection-spring-24x500-329')).toHaveText('91');
      await expect(site.rowScore('metro-eska-spring-24x500-599')).toHaveText('29');
    });
  });
}

// Traces to: L2-030.4
test('the price warning persists without a dismiss action on every direct route', async ({ page, guard }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T12:00:00-05:00');
  await expect(site.count).toContainText('6 offers');
  await expect(site.staleBanner).toHaveCount(0);
  await page.clock.fastForward(4 * 86_400_000);
  guard.allow(/^console error: .*status of 404.*\/nowhere\)$/);
  for (const path of ['/', '/guide', '/chat', '/compare', '/lista', '/deal/foodbasics-selection-spring-24x500-329', '/nowhere']) {
    await page.goto(path);
    await expect(site.staleBanner, path).toBeVisible({ timeout: 2000 });
    await expect(site.staleBanner).toContainText('Data was last checked on Dec 27, 2026. Confirm any price in store before you go.');
    await expect(site.staleButtons).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(site.staleBanner).toBeVisible();
  }
});

// Traces to: L2-030.4
test('an empty market triggers a warning before the check is a week old', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async (route) => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((o: { window: { to: string } | null }) => o.window?.to === '2026-12-30');
    await route.fulfill({ json });
  });
  await site.open('/', '2026-12-31T12:00:00-05:00');
  await expect(site.noCurrent).toBeVisible();
  await expect(site.staleBanner).toContainText('Dec 27, 2026');
});

// Traces to: L2-006.3 (part), L2-030.2
test('expired and stale flags stay with the pack in their own labelled section', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T12:00:00-05:00');
  await site.lapsedToggle.press('Enter');
  await expect(site.expiredHeading).toBeVisible({ timeout: 1300 });
  await expect(site.lapsedToggle).toHaveAttribute('aria-controls', 'lapsed');
  await expect(site.lapsedList).toHaveId('lapsed');
  await expect(site.lapsedBadges).toHaveCount(10);
  await expect(site.lapsedBadges.first()).toHaveCSS('border-top-style', 'solid');
  await expect(site.rowFlags('metro-eska-spring-24x500-599')).toHaveText('Expired Dec 30');
  await expect(site.rowAmount('metro-eska-spring-24x500-599')).toHaveCSS('text-decoration-line', 'line-through');
  await site.lapsedToggle.press('Enter');
  await expect(site.expiredHeading).toHaveCount(0);
  await expect(site.lapsedToggle).not.toHaveAttribute('aria-controls');
  await expect(site.lapsedToggle).toBeFocused();
});
