import { expect, test } from './guard';
import { Site } from './pages/site.page';

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';
const warning = 'sorso: choices cannot be saved on this device (storage is blocked or full)';
const storageProblem = /^console warning: sorso: choices cannot be saved on this device \(storage is blocked or full\) \(/;

// Traces to: L2-040.1, L2-059.3
test('blocked storage keeps four choices in memory and warns just once', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(storageProblem);
  const warnings: string[] = [];
  page.on('console', message => { if (message.type() === 'warning') warnings.push(message.text()); });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage is blocked', 'SecurityError'); },
    });
  });
  await site.open();
  await expect(site.unsavedNotice).toHaveCount(1);
  await expect(site.unsavedNotice).toContainText('Your choices will not be saved.');
  await site.themeToggle.click();
  await expect(site.documentRoot).toHaveAttribute('data-theme', 'dark');
  await site.unit('24-pack').click();
  await expect(site.heroPrice).toHaveText('$3.29');
  await site.compareBest.click();
  await expect(site.compareBest).toHaveAttribute('aria-pressed', 'true');
  await site.saveBest.click();
  await expect(site.unsavedNotice).toHaveCount(1);
  await site.dismissUnsaved.click();
  await site.unit('500 mL').click();
  await site.listaLink.click();
  await expect(site.ticketLines).toHaveCount(1);
  expect(await site.ticketIds()).toEqual([food]);
  await expect(site.firstSavedPrice).toHaveText('$0.14 per 500 mL');
  await expect(site.compareLink).toHaveAccessibleName('Compare (1)');
  await expect(site.documentRoot).toHaveAttribute('data-theme', 'dark');
  await expect(site.unsavedNotice).toHaveCount(0);
  expect(warnings).toEqual([warning]);
});
