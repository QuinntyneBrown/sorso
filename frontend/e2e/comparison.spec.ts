import { expect, test } from './guard';
import { Site } from './pages/site.page';

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';
const fizz = 'foodbasics-irresistible-sparkling-6x1l-444';

// Traces to: L2-024.1, L2-024.2, L2-024.5 (part)
test('a fourth comparison is refused without disturbing the chosen three', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  const ids = [metro, food, fizz];
  const fourth = 'metro-irresistible-sparkling-6x1l-549';
  for (const [rank, id] of [[1, metro], [0, food], [2, fizz], [3, fourth]] as const) {
    await site.moreForRank(rank).press('Enter');
    await site.rowCompare(id).press('Enter');
  }
  await expect(site.alert).toHaveText('You can compare three offers. Remove one first.', { timeout: 1500 });
  await expect(site.rowCompare(fourth)).toHaveAttribute('aria-pressed', 'false');
  expect(await site.savedComparison()).toEqual(ids);
  await page.goto('/compare');
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.comparisonIds()).toEqual(ids);
});
