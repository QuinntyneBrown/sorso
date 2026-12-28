import { expect, test } from './guard';
import { Site } from './pages/site.page';
import fixture from './fixtures/catalog.source.json';

const nearby = [...fixture.stores].sort((a, b) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id));
const nameOf = (store: { name: string }) => store.name.split(' (')[0];

// Traces to: L2-019.1, L2-019.7
test('radar pins follow road order and distinguish the winner and unpriced store without colour', async ({ page, guard }) => {
  const site = new Site(page);
  await site.open('/#radar');
  await expect(site.pins).toHaveCount(8);
  await expect(site.radarRows).toHaveCount(8);
  for (const [i, store] of nearby.entries()) {
    const pin = site.pins.nth(i);
    await expect(pin).toHaveText(String(i + 1));
    expect(await pin.getAttribute('aria-label')).toMatch(new RegExp('^' + (i + 1) + ' ' + nameOf(store) + ','));
    await expect(site.radarStore(i)).toContainText((i + 1) + '. ' + nameOf(store));
    if (store.id === 'costco-dundas-e') {
      await expect(pin).toHaveAccessibleName(/no current price/);
      await expect(site.pinDiamond(i)).toBeVisible();
    } else if (store.id === 'foodbasics-hurontario') {
      await expect(pin).toHaveAccessibleName(/lowest still water on a flyer/);
      await expect(site.pinCircles(i)).toHaveCount(2);
    } else {
      await expect(site.pinCircles(i)).toHaveCount(1);
    }
  }
  expect(await guard.problems()).toEqual([]);
});
