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

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';

// Traces to: L2-060.2, L2-035.4 (part), L2-029.1 (part)
test('assistant results include all CAD units, conditions, checks and flyer expiry', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  const condition = 'Test only · Use the membership card at checkout';
  await tools.install();
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.offers.find((o: { id: string }) => o.id === food).memberCondition = condition;
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  const result = await tools.search({ limit: 10 });
  expect(result.offers?.[0]).toMatchObject({
    offerId: food, currency: 'CAD', product: 'Selection Spring Water', storeId: 'foodbasics-hurontario',
    advertised: 'Advertised $3.29 for 24 × 500 mL', condition, drivingKm: 1.77,
    prices: { perLitre: '$0.27', perBottle: '$0.14', perCase: '$3.29' },
    verifiedOn: 'Checked on Dec 27, 2026', verifiedAt: '2026-12-27T09:00:00-05:00',
    window: { from: '2026-12-24', to: '2026-12-30' }, expiresAt: '2026-12-31T05:00:00.000Z',
    sourceUrl: 'https://www.flyerdeals.ca/stores/food-basics/specials/selection-spring-water-offer-73528669/',
  });
  expect(result.offers?.map(o => o.offerId)).toContain(metro);
  await page.clock.fastForward(4 * 86_400_000);
  const after = await tools.search({ limit: 10 });
  expect(after.offers?.map(o => o.offerId)).toEqual([
    'metro-irresistible-sparkling-6x1l-549', 'metro-selection-sparkling-12x355-649',
  ]);
});

const cans = ['nofrills-pc-sparkling-12x355-575', 'rcss-pc-sparkling-12x355-575'];
const metroCans = 'metro-selection-sparkling-12x355-649';

// Traces to: L2-060.3
test('assistant comparisons return every lowest case price without changing choices', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  await tools.install();
  await site.open();
  await expect(site.heroPrice).toBeVisible();
  const before = await tools.choices();
  for (const [ids, winners] of [
    [[metro, food], [food]],
    [cans, cans],
    [[cans[1], metroCans, cans[0]], [cans[1], cans[0]]],
    [[...cans, food], [food]],
  ]) {
    const result = await tools.compare(ids);
    expect(result.status).toBe('ok');
    expect(result.offers?.map(o => o.offerId)).toEqual(ids);
    expect(result.cheapestIds).toEqual(winners);
    expect(await tools.choices()).toEqual(before);
  }
});

// Traces to: L2-060.4
test('assistant rejects malformed inputs and unavailable offers without a prompt or side effect', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  await tools.install();
  await site.open();
  await expect(site.heroPrice).toBeVisible();
  const before = await tools.choices();
  const prompts: string[] = [];
  page.on('dialog', async dialog => { prompts.push(dialog.message()); await dialog.dismiss(); });
  for (const input of [
    null, [], { limit: 0 }, { limit: 11 }, { limit: 1.5 }, { offset: -1 }, { brand: 'unknown' },
    { pack: 'unknown' }, { kind: 'unknown' }, { label: 'unknown' }, { order: 'unknown' },
    { water: 'unknown' }, { maxKm: -1 }, { maxKm: NaN }, { storeId: ' ' }, { extra: 'unexpected' },
  ]) expect(await tools.search(input)).toMatchObject({ status: 'invalid', message: expect.any(String) });
  for (const ids of [[], [food], [food, food], [food, ''], [food, ' ' + metro], [food, metro, ...cans]]) {
    expect(await tools.compare(ids)).toMatchObject({ status: 'invalid', message: expect.any(String) });
  }
  expect(await tools.save('')).toMatchObject({ status: 'invalid' });
  expect(await tools.invoke('save_water_offer', { offerId: food, approve: true })).toMatchObject({ status: 'invalid' });
  for (const id of ['unknown', 'nofrills-shelf-spring-24x500-298']) {
    expect(await tools.compare([food, id])).toMatchObject({ status: 'unavailable', message: expect.any(String) });
    expect(await tools.save(id)).toMatchObject({ status: 'unavailable', message: expect.any(String) });
  }
  expect(prompts).toEqual([]);
  expect(await tools.choices()).toEqual(before);
});

// Traces to: L2-060.5
test('assistant tools follow loading, failure and retry in one document', async ({ page, guard }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  await tools.install();
  const path = '**/data/catalog.*.json';
  guard.allow(/^console error: Failed to load resource: .*status of 503 .*\/data\/catalog\.[\w-]+\.json\)$/);
  guard.allow(/^console warning: sorso: the price catalog did not load \(HTTP 503\) /);
  const gate = Promise.withResolvers<void>();
  await page.route(path, async route => {
    await gate.promise;
    await route.fulfill({ status: 503 });
  });
  const loading = site.open('/guide');
  const checkState = async (status: string) => {
    expect(await tools.search({})).toEqual({ status });
    expect(await tools.compare([food, metro])).toEqual({ status });
    expect(await tools.save(food)).toEqual({ status });
    expect(await tools.saved()).toBeNull();
  };
  try {
    await expect(site.heading).toHaveText('In the water aisle');
    await checkState('loading');
  } finally {
    gate.resolve();
    await loading;
  }
  await expect(site.guideRetry).toBeVisible();
  await checkState('error');
  await page.unroute(path);
  await site.guideRetry.press('Enter');
  await expect(site.guidePacks).toHaveCount(3);
  expect((await tools.search({})).offers?.[0]?.offerId).toBe(food);
  expect((await tools.compare([food, metro])).cheapestIds).toEqual([food]);
  expect(await tools.saved()).toBeNull();
});

// Traces to: L2-060.6 (part)
test('assistant saves only after the shopper approves the named offer and conditions', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  const condition = 'Test only · Use the membership card at checkout';
  await tools.install();
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.offers.find((o: { id: string }) => o.id === food).memberCondition = condition;
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.heroPrice).toBeVisible();
  for (const approve of [false, true]) {
    expect(await tools.saved()).toBeNull();
    const prompt = page.waitForEvent('dialog');
    let settled = false;
    const request = tools.save(food).then(answer => { settled = true; return answer; });
    const dialog = await prompt;
    try {
      expect(settled).toBe(false);
      expect(dialog.type()).toBe('confirm');
      for (const fact of ['Add to La Mia Lista?', 'Selection Spring Water', 'Food Basics & Pharmacy',
        '$3.29 for 24 × 500 mL', condition, 'Checked on Dec 27, 2026', 'Ends Dec 30']) {
        expect(dialog.message()).toContain(fact);
      }
    } finally {
      if (approve) await dialog.accept();
      else await dialog.dismiss();
    }
    expect((await request).status).toBe(approve ? 'added' : 'cancelled');
    if (!approve) expect(await tools.saved()).toBeNull();
  }
  expect((await site.savedTicket()).map(item => item.id)).toEqual([food]);
});

// Traces to: L2-060.6 (part)
test('assistant rechecks the clock if a flyer ends during approval', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  await tools.install();
  await site.open('/', '2026-12-30T23:59:59-05:00');
  await page.clock.setFixedTime(new Date('2026-12-30T23:59:59-05:00'));
  await expect(site.heroPrice).toBeVisible();
  expect((await tools.search({})).offers?.[0]?.offerId).toBe(food);
  await tools.expireOnApproval('2026-12-31T05:00:00.000Z');
  expect(await tools.save(food)).toMatchObject({ status: 'unavailable' });
  expect(await tools.saved()).toBeNull();
  expect((await tools.search({})).offers?.map(o => o.offerId)).not.toContain(food);
});

for (const timing of ['before', 'during']) {
  for (const status of ['present', 'full']) {
    // Traces to: L2-060.6, L2-026.6
    test(`assistant respects the latest ticket when ${status} ${timing} approval`, async ({ page }) => {
      const tools = new BrowserTools(page);
      const site = new Site(page);
      const ids = status === 'present'
        ? [metro, food]
        : [metro, ...Array.from({ length: 29 }, (_, i) => `retired-${i}`)];
      await tools.install();
      const initial = timing === 'before' ? ids : [metro];
      await site.openTicket(initial);
      await expect(site.ticketLines).toHaveCount(initial.length);
      if (timing === 'during') await tools.changeTicketOnApproval(ids);
      else page.on('dialog', dialog => dialog.accept());
      expect(await tools.save(food)).toEqual({ status });
      expect(await site.savedTicket()).toEqual(ids.map(id => ({ id, addedAt: '2026-12-27T17:00:00.000Z' })));
      await expect(site.ticketLines).toHaveCount(ids.length);
      expect(await site.ticketIds()).toEqual(ids);
    });
  }
}

// Traces to: L2-005.4 (part), L2-060.2 (part), L2-060.3 (part), L2-060.6 (part)
test('regional assistant results retain the location through approval', async ({ page }) => {
  const site = new Site(page);
  const tools = new BrowserTools(page);
  const store = 'Metro (Iona Plaza / Mississauga Valley) (Outside Mississauga)';
  await tools.install();
  await site.markRegional('metro-iona');
  await site.open();
  await expect(site.count).toBeVisible();
  const search = await tools.search({ brand: 'eska' });
  expect(search.offers).toMatchObject([{ offerId: metro, store }]);
  const comparison = await tools.compare([food, metro]);
  expect(comparison.offers).toContainEqual(expect.objectContaining({ offerId: metro, store }));
  const prompt = page.waitForEvent('dialog');
  const request = tools.save(metro);
  const dialog = await prompt;
  const message = dialog.message();
  await dialog.dismiss();
  expect(message).toContain(store);
  expect((await request).status).toBe('cancelled');
  expect(await tools.saved()).toBeNull();
});
