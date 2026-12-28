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
