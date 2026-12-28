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


// Traces to: L2-010.1, L2-010.2
test('the price sentence switches from a bottle count to one total volume and back', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#calculator');
  await expect(site.priceSentence).toContainText('bottles or cans of', { timeout: 1600 });
  await expect(site.bottleCount).toHaveValue('24');
  await expect(site.eachVolume).toHaveValue('500');
  await site.calculate('5.39', '40', '500');
  await expect(site.truePrice).toHaveText('$0.27/L');
  await expect(site.stickerMaths).toContainText('$5.39 ÷ (40 × 500 mL) × 1000 = $0.27');
  await expect(site.stickerMaths).toContainText('$0.13');
  await expect(site.stickerMaths).toContainText('$3.23');
  await site.stickerBasis.press('Enter');
  await expect(site.stickerBasis).toBeFocused();
  await expect(site.bottleCount).toHaveCount(0);
  await expect(site.eachVolume).toHaveCount(0);
  await expect(site.packVolume).toHaveValue('500');
  await expect(site.priceSentence).toContainText('for a total of');
  await site.stickerPrice.fill('1.25');
  await site.packVolume.fill('1000');
  await expect(site.truePrice).toHaveText('$1.25/L');
  await expect(site.stickerMaths).toContainText('$1.25 ÷ 1000 mL × 1000 = $1.25');
  await expect(site.stickerMaths).toContainText('$15.00');
  await site.stickerBasis.press('Space');
  await expect(site.bottleCount).toHaveValue('40');
  await expect(site.eachVolume).toHaveValue('1000');
  await expect(site.truePrice).toHaveText('$0.03/L');
});
