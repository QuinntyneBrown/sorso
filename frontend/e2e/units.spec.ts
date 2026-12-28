import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-008.1, L2-008.4, L2-008.6
test('unit arrows wrap, move focus and announce each price change once', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  await expect(site.unitNotice).toBeEmpty();
  const observed = await site.watchUnitNotices();
  const expected: string[] = [];
  await site.unit('$/L').focus();
  for (const [key, label, amount, spoken] of [
    ['ArrowLeft', '24-pack', '$3.29', 'per 24 bottles of 500 millilitres'],
    ['ArrowRight', '$/L', '$0.27', 'per litre'],
    ['ArrowDown', '500 mL', '$0.14', 'per 500 millilitre bottle'],
    ['ArrowUp', '$/L', '$0.27', 'per litre'],
    ['ArrowRight', '500 mL', '$0.14', 'per 500 millilitre bottle'],
  ]) {
    await page.keyboard.press(key);
    await expect(site.unit(label)).toBeFocused();
    await expect(site.unit(label)).toBeChecked();
    await expect(site.unitTabStops).toHaveAccessibleName(label);
    await expect(site.heroPrice).toHaveText(amount);
    const message = 'Prices shown ' + spoken;
    await expect(site.unitNotice).toHaveText(message, { timeout: 1600 });
    expected.push(message);
    expect(await observed.jsonValue()).toEqual(expected);
  }
  await observed.dispose();
  await page.reload();
  await expect(site.unit('500 mL')).toBeChecked();
  await expect(site.heroPrice).toHaveText('$0.14');
  await expect(site.unitNotice).toBeEmpty();
});

for (const [choice, amount, size] of [['500 mL', '$0.14', '500 mL'], ['24-pack', '$3.29', '24 × 500 mL']]) {
  // Traces to: L2-008.2
  test(`the selected price follows the shopper across views in ${choice}`, async ({ page }) => {
    const site = new Site(page);
    const fact = amount + ' per ' + size;
    await site.open();
    await site.unit(choice).click();
    await expect(site.heroPrice).toHaveText(amount);
    await expect(site.heroUnit).toContainText('per ' + size, { timeout: 1600 });
    await expect(site.rankedPrices.first()).toHaveText(amount);
    await expect(site.leadingUnit('per ' + size)).toBeVisible();
    await site.saveBest.click();
    await site.compareBest.click();
    await site.revealRadar();
    await expect(site.radarAmount).toHaveText(amount);
    await expect(site.radarUnit).toContainText('per ' + size);
    await site.heroDossier.click();
    await expect(site.dossierWinner).toContainText(fact);
    await site.closeDialog.click();
    await expect(site.heroDossier).toBeFocused();
    await expect(page).toHaveURL('/');

    await page.goto('/compare');
    await site.suggestion('metro-eska-spring-24x500-599').click();
    await expect(site.comparedUnit).toContainText('Per ' + size);
    await expect(site.comparedUnit).toContainText(amount);
    await page.goto('/lista');
    await expect(site.firstSavedPrice).toHaveText(fact);
    await page.goto('/deal/foodbasics-selection-spring-24x500-329');
    await expect(site.dealPrice).toHaveText(fact);
    await page.goto('/guide');
    await expect(site.guidePrice).toHaveText(fact);
    await page.goto('/chat');
    await site.ask("Where's the cheapest still water?");
    await expect(site.chatPrices.first()).toHaveText(amount + '/' + size);
  });
}

// Traces to: L2-008.5
test('shopping figures use tabular numerals on a phone and desktop', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.revealRadar();
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const fact of [
      site.heroPrice, site.heroCountdown, site.heroDrive, site.dollarNumber.first(),
      site.rankedPrices.first(), site.rowPack(0, '24 × 500 mL'),
      site.rowScore('foodbasics-selection-spring-24x500-329'), site.radarAmount,
    ]) {
      await expect(fact).toBeVisible();
      await expect(fact).toHaveCSS('font-variant-numeric', /tabular-nums/, { timeout: 1500 });
    }
  }
});
