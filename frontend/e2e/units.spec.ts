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
