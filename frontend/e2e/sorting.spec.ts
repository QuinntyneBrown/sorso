import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-017.1, L2-017.5, L2-006.1 (part)
test('cheapest order stays the same in all three display units', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.showAllRanked.click();
  await expect(site.rankedPrices).toHaveText([
    '$0.27', '$0.50', '$0.74', '$0.92', '$1.25', '$1.35', '$1.35', '$1.52', '$2.84',
  ], { timeout: 2500 });
  const ids = await site.rankedIds();
  expect(new Set(ids).size).toBe(9);
  for (const [label, price] of [['500 mL', '$0.14'], ['24-pack', '$3.29'], ['$/L', '$0.27']]) {
    await site.unit(label).click();
    await expect(site.rankedPrices.first()).toHaveText(price);
    expect(await site.rankedIds()).toEqual(ids);
  }
});

// Traces to: L2-017.2, L2-017.4
test('drive order starts at Food Basics and keeps unranked prices after filtered ranks', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.showAllRanked.click();
  await site.showAllUnranked.click();
  await expect(site.visibleOffers).toHaveCount(16);
  const before = await site.visibleIds();
  await site.sortBy.selectOption('drive');
  const ranked = await site.rankedIds();
  expect(ranked[0]).toBe('foodbasics-selection-spring-24x500-329');
  expect(ranked[1]).toBe('foodbasics-irresistible-sparkling-6x1l-444');
  expect(ranked.at(-1)).toBe('rcss-perrier-750');
  expect(await site.visibleIds()).toEqual([...ranked, ...before.slice(9)]);

  await site.distance.selectOption('2');
  await expect(site.visibleOffers).toHaveCount(4);
  const nearby = await site.visibleIds();
  for (const sort of ['price', 'value', 'drive']) {
    await site.sortBy.selectOption(sort);
    const ids = await site.visibleIds();
    expect(ids.slice(2)).toEqual(nearby.slice(2));
    expect(ids.slice().sort()).toEqual(nearby.slice().sort());
  }
});

// Traces to: L2-012.4, L2-017.3, L2-017.4
test('score order ranks still and sparkling separately and hides an empty group', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.sortBy.selectOption('value');
  await expect(site.scoreList('Still')).toBeVisible({ timeout: 2000 });
  await expect(site.scores('Still')).toHaveText(['98', '36']);
  await expect(site.scores('Sparkling')).toHaveText(['98', '86', '74', '60', '59', '46', '34']);
  await site.unit('24-pack').click();
  await expect(site.unit('24-pack')).toBeChecked();
  await expect(site.scores('Still')).toHaveText(['98', '36']);
  await expect(site.scores('Sparkling')).toHaveText(['98', '86', '74', '60', '59', '46', '34']);
  for (const kind of ['Still', 'Sparkling'] as const) {
    await expect(site.ranks(kind).first()).toHaveText('Rank 1');
  }
  await site.sentencePack.selectOption('cans');
  await expect(site.scoreList('Still')).toHaveCount(0);
  await expect(site.ranks('Sparkling')).toHaveText(['Rank 1', 'Rank 2', 'Rank 3']);
  await expect(site.scores('Sparkling')).toHaveText(['60', '59', '46']);
  await site.unit('500 mL').click();
  await expect(site.unit('500 mL')).toBeChecked();
  await expect(site.scores('Sparkling')).toHaveText(['60', '59', '46']);
  await site.sortBy.selectOption('price');
  await expect(site.scoreList('Sparkling')).toHaveCount(0);
  await expect(site.rankedRows).toHaveCount(3);
});
