import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-039.2 (part)
test('changing the price unit updates another open tab', async ({ page, context }) => {
  const first = new Site(page);
  const second = new Site(await context.newPage());
  await Promise.all([first.open(), second.open()]);
  await expect(second.heroPrice).toHaveText('$0.27');
  await first.unit('24-pack').click();
  await expect(second.unit('24-pack')).toBeChecked();
  await expect(second.heroPrice).toHaveText('$3.29');
  await second.unit('500 mL').click();
  await expect(first.heroPrice).toHaveText('$0.14');
});

// Traces to: L2-039.2 (part), L2-042.1 (part)
test('another tab follows a theme choice and its removal', async ({ page, context }) => {
  const first = new Site(page);
  const second = new Site(await context.newPage());
  await Promise.all([page, second.page].map((tab) => tab.emulateMedia({ colorScheme: 'light' })));
  await Promise.all([first.open(), second.open()]);
  await expect(second.documentRoot).toHaveAttribute('data-theme', 'light');
  await first.themeToggle.click();
  await expect(second.documentRoot).toHaveAttribute('data-theme', 'dark');
  await page.evaluate(() => localStorage.removeItem('sorso.v1.theme'));
  await expect(second.documentRoot).toHaveAttribute('data-theme', 'light');
});

// Traces to: L2-039.2 (part)
test('comparison selections follow changes in another tab without a second toast', async ({ page, context }) => {
  const first = new Site(page);
  const second = new Site(await context.newPage());
  await Promise.all([first.open(), second.open()]);
  await expect(second.compareBest).toHaveAttribute('aria-pressed', 'false');
  await first.compareBest.click();
  await expect(second.compareBest).toHaveAttribute('aria-pressed', 'true');
  await expect(second.compareLink).toHaveAccessibleName('Compare (1)');
  await expect(second.toast).toHaveCount(0);
  await second.compareBest.click();
  await expect(first.compareBest).toHaveAttribute('aria-pressed', 'false');
  await expect(first.compareLink).toHaveAccessibleName('Compare');
  await expect(first.toast).toHaveCount(0);
});

// Traces to: L2-039.2, L2-026.1 (part)
test('the ticket and the best buy reflect changes from each other', async ({ page, context }) => {
  const first = new Site(page);
  const second = new Site(await context.newPage());
  await Promise.all([first.open(), second.open('/lista')]);
  await expect(second.emptyTicket).toBeVisible();
  await first.saveBest.click();
  await expect(second.ticketStore).toContainText('Food Basics');
  await second.removeTicketLine.click();
  await expect(first.saveBest).toHaveAccessibleName(/^Add to/);
  await expect(second.emptyTicket).toBeVisible();
});
