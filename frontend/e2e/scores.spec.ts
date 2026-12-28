import { expect, test } from './guard';
import { Site } from './pages/site.page';

const still = 'foodbasics-selection-spring-24x500-329';
const sparkling = 'foodbasics-irresistible-sparkling-6x1l-444';
const shelf = 'nofrills-shelf-spring-24x500-298';

// Traces to: L2-013.3
test('score explanations describe value without judging taste or quality', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  for (const id of [still, sparkling, shelf]) {
    await (id === shelf ? site.rowNotRated(id) : site.rowExplain(id)).click();
    await expect(site.dialog).toBeVisible();
    if (id === shelf) await expect(site.dialog).toContainText('Not rated');
    else {
      await expect(site.scoreTotal).toHaveText('98 / 100');
      for (const label of ['Price', 'Proximity', 'Freshness of check']) await expect(site.dialog).toContainText(label);
    }
    const explanation = (await site.dialog.innerText()).replace('Taste is yours to judge.', '');
    expect(explanation).not.toMatch(/\b(tast\w*|quality|purity|flavou?r\w*)\b/i);
    await page.keyboard.press('Escape');
    await expect(site.dialog).toHaveCount(0);
  }
});
