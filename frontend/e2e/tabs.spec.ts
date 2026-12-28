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

// Traces to: L2-039.1
test('only four versioned choices persist after shopping and asking a question', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ colorScheme: 'light' });
  await site.open();
  await site.unit('24-pack').click();
  await site.themeToggle.click();
  await site.saveBest.click();
  await site.compareBest.click();
  await site.brand.selectOption('eska');
  await site.calculate('5.39', '40', '500');
  await expect(site.truePrice).toContainText('$0.27');
  await page.goto('/chat');
  await site.ask('How much for 3 cases of Eska?');
  await expect(site.answer).toContainText('$17.97');
  const id = 'foodbasics-selection-spring-24x500-329';
  const saved = await page.evaluate(() => Object.fromEntries(
    Object.entries(localStorage).map(([key, raw]) => [key, JSON.parse(raw)]),
  ));
  expect(saved).toEqual({
    'sorso.v1.unit': { v: 1, value: 'case' },
    'sorso.v1.theme': { v: 1, value: 'dark' },
    'sorso.v1.compare': { v: 1, value: [id] },
    'sorso.v1.lista': { v: 1, value: [{ id, addedAt: expect.stringMatching(/^2026-12-27T17:/) }] },
  });
  expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
});
