import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-005.4 (part), L2-010.4
test('regional calculator examples keep their own evidence and a local comparison', async ({ page }) => {
  const site = new Site(page);
  await site.markRegional('metro-iona');
  await site.open();
  await expect(site.heroStore).toContainText('Food Basics');
  await site.revealCalculator();
  const store = 'Metro (Outside Mississauga)';
  await expect(site.exampleButtons).toHaveAccessibleName(store + ' 12 × 355 mL cans', { timeout: 1500 });
  await site.exampleButtons.press('Enter');
  await expect(site.stickerPrice).toHaveValue('6.49');
  await expect(site.packVolume).toHaveValue('4260');
  await expect(site.exampleSource).toContainText('Example from ' + store + ', checked on Dec 27, 2026.');
  await expect(site.exampleLink).toHaveAccessibleName('Source for Selection Sparkling Water at ' + store);
  await expect(site.exampleLink).toHaveAttribute('href', 'https://www.flyerdeals.ca/specials/water');
  await expect(site.stickerVerdict).toContainText('$3.29 at Food Basics & Pharmacy');
});
