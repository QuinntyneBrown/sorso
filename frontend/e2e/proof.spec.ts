import { expect, test } from './guard';
import { Site } from './pages/site.page';
import fixture from './fixtures/catalog.source.json';

const flyer = 'foodbasics-selection-spring-24x500-329';

// Traces to: L2-029.1 (part), L2-029.2
test('the flyer receipt shows the advertised pack and calculation at either width', async ({ page }) => {
  const site = new Site(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open();
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 720 });
    await site.unit('500 mL').click();
    await site.heroProof.press('Enter');
    await expect(site.dialog).toHaveAccessibleName('Where this price came from');
    await expect(site.receiptPrice).toHaveText('$3.29', { timeout: 1500 });
    await expect(site.receipt).toContainText('for 24 × 500 mL');
    await expect(site.receiptSteps).toHaveCount(3);
    await expect(site.receiptSteps.first()).toContainText('$3.29 for 24 × 500 mL');
    await expect(site.receiptSteps.first()).toContainText('Ends Dec 30');
    await expect(site.receiptSteps.nth(1)).toContainText('$3.29 ÷ 12 L = $0.27 per L');
    await expect(site.receiptSteps.last()).toContainText('Checked on Dec 27, 2026');
    await expect(site.receiptSteps.last()).toContainText('flyerdeals.ca');
    await expect(site.receiptSource).toHaveAttribute('href', fixture.offers.find(o => o.id === flyer)!.sourceUrl!);
    await expect(site.closeDialog).toBeFocused();
    await expect(site.receiptSource).toBeInViewport({ ratio: 1 });
    expect(await site.receiptOverflow).toBe(0);
    await page.keyboard.press('Escape');
    await expect(site.heroProof).toBeFocused();
    await expect(site.dialog).toHaveCount(0);
  }
});
