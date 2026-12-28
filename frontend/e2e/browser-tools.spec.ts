import { expect, test } from './guard';
import { BrowserTools } from './pages/browser-tools';
import { Site } from './pages/site.page';

// Traces to: L2-060.1
for (const mode of ['normal', 'absent', 'reject-compare'] as const) {
  test(`assistant discovery keeps shopping usable with ${mode} registration`, async ({ page }) => {
    const tools = new BrowserTools(page);
    await tools.install(mode);
    const site = new Site(page);
    await site.open();
    await expect(site.heroPrice).toHaveText('$0.27');
    const expected = [
      ['search_water_offers', true], ['compare_water_offers', true], ['save_water_offer', false],
    ];
    expect(await tools.registrations()).toEqual(mode === 'absent' ? []
      : expected.filter(([name]) => mode === 'normal' || name !== 'compare_water_offers'));
    expect(await tools.calls()).toEqual([]);
    expect(await tools.saved()).toBeNull();
  });
}

// Traces to: L2-060.2 (part)
test('assistant search follows the leaderboard and applies every search filter before paging', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  await tools.install();
  await site.open();
  await site.showAllRanked.press('Enter');
  await expect(site.rankedRows).toHaveCount(9);
  const ids = await site.rankedIds();
  for (const [input, expected] of [
    [{ limit: 10 }, ids],
    [{ brand: 'eska' }, [ids[1]]],
    [{ pack: 'cans' }, ids.slice(5, 8)],
    [{ label: 'national' }, [ids[1], ids[8]]],
    [{ kind: 'still' }, ids.slice(0, 2)],
    [{ water: 'spring' }, ids.slice(0, 2)],
    [{ water: 'purified' }, []],
    [{ storeId: 'metro-iona', water: 'sparkling' }, [ids[3], ids[7]]],
    [{ maxKm: 1.77 }, [ids[0], ids[2]]],
    [{ pack: 'cans', order: 'drive' }, [ids[7], ids[5], ids[6]]],
  ] as const) {
    const result = await tools.search(input);
    expect(result.status).toBe('ok');
    expect(result.offers?.map(item => item.offerId), JSON.stringify(input)).toEqual(expected);
    expect(result.total).toBe(expected.length);
  }
  const slice = await tools.search({ offset: 3, limit: 2 });
  expect(slice.total).toBe(9);
  expect(slice.offers?.map(item => item.offerId)).toEqual(ids.slice(3, 5));
  expect(await tools.saved()).toBeNull();
});
