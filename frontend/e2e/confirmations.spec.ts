
import { expect, test } from './guard';
import { Site } from './pages/site.page';

for (const [destination, message, action, title] of [
  ['/lista', 'Added to La Mia Lista.', 'See list', 'La Mia Lista'],
  ['/compare', 'Added to your comparison.', 'Compare', 'Compare deals'],
] as const) {
  // Traces to: L2-064.1
  test('a confirmation links the added offer to ' + destination, async ({ page }) => {
    const site = new Site(page);
    await site.open();
    await (destination === '/lista' ? site.saveBest : site.compareBest).press('Enter');
    await expect(site.confirmation).toContainText(message, { timeout: 1800 });
    await expect(site.confirmationLink).toHaveAccessibleName(action, { timeout: 1800 });
    await expect(site.confirmationLink).toHaveAttribute('href', destination);
    await expect(site.dismissToast).toBeVisible();
    await site.confirmationLink.press('Enter');
    await expect(page).toHaveURL(destination);
    await expect(site.title(title)).toHaveCount(1);
    await expect(site.toast).toHaveCount(0);
  });
}


// Traces to: L2-064.2 (part)
test('a routine confirmation stays for five seconds from the save', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.saveBest).toBeVisible();
  await page.clock.pauseAt(new Date('2026-12-27T12:01:00-05:00'));
  await site.saveBest.press('Enter');
  // Let Angular render the confirmation before measuring its lifetime.
  await page.clock.runFor(1);
  await expect(site.addedToTicket).toBeVisible({ timeout: 1500 });
  await page.clock.runFor(4999);
  await expect(site.addedToTicket).toBeVisible();
  await page.clock.runFor(1);
  await expect(site.toast).toHaveCount(0, { timeout: 1500 });
  await expect(site.saveBest).toBeFocused();
});
