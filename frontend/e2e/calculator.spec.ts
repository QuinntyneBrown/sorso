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


// Traces to: L2-010.1 (part), L2-011.2
test('a new calculator sentence starts with the price and a quiet prompt', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await site.revealCalculator();
  await expect(site.priceSentence).toContainText('It costs $', { timeout: 1500 });
  await expect(site.stickerPrice).toHaveAccessibleName('Price ($)');
  await expect(site.stickerPrice).toHaveValue('');
  await expect(site.stickerPrice).toHaveAttribute('inputmode', 'decimal');
  await expect(site.stickerPrice).toHaveAttribute('placeholder', '0.00');
  await expect(site.stickerPrice).not.toHaveAttribute('aria-invalid', 'true');
  await expect(site.stickerBasis).toHaveText('I only know the total volume');
  await expect(site.stickerPrompt).toContainText('Enter a price');
  await expect(site.calculatorErrors).toHaveCount(0);
  await expect(site.truePrice).toHaveCount(0);
});
