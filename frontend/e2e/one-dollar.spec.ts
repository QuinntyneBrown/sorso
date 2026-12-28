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
  await site.omitSecondStillFlyer();
  await site.open();
  await expect(site.dollar).toContainText('7.3 at Food Basics & Pharmacy.');
  await expect(site.dollar).not.toContainText('more');
  await expect(site.dollarNumber).toHaveText('7.3');
  await expect(site.pendingBottles).toHaveCount(0);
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
  await expect(site.dollarNumber).toHaveText('7.3');
  await expect(site.pendingBottles).toHaveCount(0);
  await expect(site.bottles).toHaveCount(8);
  await expect(site.bottleGroups).toHaveCount(2);
  await expect(site.bottleGroups.first()).toHaveAccessibleName('4.0 bottles');
  await expect(site.bottleGroups.last()).toHaveAccessibleName('3.3 bottles');
  await expect(site.bottleFill).toHaveAttribute('height', '180');
  await expect(site.bottleFill).toHaveAttribute('y', '420');
});

// Traces to: L2-062.5
test('the count starts on entry and finishes immediately on a reduced motion request', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await site.open();
  await expect(site.dollarNumber).toHaveText('4.0', { timeout: 2000 });
  await expect(site.pendingBottles).toHaveCount(4);
  await site.bottleRow.scrollIntoViewIfNeeded();
  await expect(site.dollarNumber).toHaveText(/^[56]\.0$/);
  await page.clock.pauseAt(new Date('2026-12-27T12:00:10-05:00'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Allow the preference change to render, without advancing to another bottle drop.
  await expect.poll(async () => {
    await page.clock.runFor(16);
    return site.dollarNumber.textContent();
  }).toBe('7.3');
  await expect(site.pendingBottles).toHaveCount(0);
  await expect(site.bottles.last()).toHaveCSS('opacity', '1');
});

for (const flyers of [1, 2]) {
  // Traces to: L2-062.6
  test(`bottle layout keeps labels and bottles apart with ${flyers} flyer(s)`, async ({ page }) => {
    const site = new Site(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (flyers === 1) await site.omitSecondStillFlyer();
    await site.open();
    await expect(site.bottleGroups).toHaveCount(flyers);
    await expect(site.bottles).toHaveCount(8);
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      for (const width of [360, 560, 561, 576, 767, 768, 900, 901, 992, 1024, 1200, 1240, 1241, 1280, 1440]) {
        const height = width === 901 || width === 1241 ? 600 : width === 1024 ? 599 : 800;
        await page.setViewportSize({ width, height });
        expect(await site.dollarLayoutProblems(), `${colorScheme} ${width}×${height}`).toEqual([]);
      }
    }
  });
}
