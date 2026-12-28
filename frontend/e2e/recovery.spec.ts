import { expect, test } from './guard';
import { Site } from './pages/site.page';

const food = 'foodbasics-selection-spring-24x500-329';
const metro = 'metro-eska-spring-24x500-599';
const warning = 'sorso: choices cannot be saved on this device (storage is blocked or full)';
const storageProblem = /^console warning: sorso: choices cannot be saved on this device \(storage is blocked or full\) \(/;

// Traces to: L2-040.1, L2-059.3
test('blocked storage keeps four choices in memory and warns just once', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(storageProblem);
  const warnings: string[] = [];
  page.on('console', message => { if (message.type() === 'warning') warnings.push(message.text()); });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage is blocked', 'SecurityError'); },
    });
  });
  await site.open();
  await expect(site.unsavedNotice).toHaveCount(1);
  await expect(site.unsavedNotice).toContainText('Your choices will not be saved.');
  await site.themeToggle.click();
  await expect(site.documentRoot).toHaveAttribute('data-theme', 'dark');
  await site.unit('24-pack').click();
  await expect(site.heroPrice).toHaveText('$3.29');
  await site.compareBest.click();
  await expect(site.compareBest).toHaveAttribute('aria-pressed', 'true');
  await site.saveBest.click();
  await expect(site.unsavedNotice).toHaveCount(1);
  await site.dismissUnsaved.click();
  await site.unit('500 mL').click();
  await site.listaLink.click();
  await expect(site.ticketLines).toHaveCount(1);
  expect(await site.ticketIds()).toEqual([food]);
  await expect(site.firstSavedPrice).toHaveText('$0.14 per 500 mL');
  await expect(site.compareLink).toHaveAccessibleName('Compare (1)');
  await expect(site.documentRoot).toHaveAttribute('data-theme', 'dark');
  await expect(site.unsavedNotice).toHaveCount(0);
  expect(warnings).toEqual([warning]);
});

// Traces to: L2-040.2, L2-040.3, L2-064.6 (part)
test('a quota refusal keeps the ticket and the next edit persists both offers', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(storageProblem);
  await site.open();
  await expect(site.heroPrice).toHaveText('$0.27');
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (this === localStorage && key === 'sorso.v1.lista') {
        Storage.prototype.setItem = original;
        throw new DOMException('Quota exceeded', 'QuotaExceededError');
      }
      original.call(this, key, value);
    };
  });
  await site.saveBest.click();
  await expect(site.unsavedNotice).toBeVisible();
  await expect(site.saveBest).toHaveAccessibleName(/^Saved to/);
  await expect(site.listaLink).toHaveAccessibleName('La Mia Lista (1)');
  expect(await page.evaluate(() => localStorage.getItem('sorso.v1.lista'))).toBeNull();
  // A successful preference change cannot persist a missing list entry.
  await site.unit('24-pack').click();
  await expect(site.unsavedNotice).toBeVisible();
  await expect(site.listaLink).toHaveAccessibleName('La Mia Lista (1)');
  await site.moreForRank(1).press('Enter');
  await site.rowSave(metro).press('Enter');
  await expect(site.unsavedNotice).toHaveCount(0, { timeout: 1600 });
  await expect(site.listaLink).toHaveAccessibleName('La Mia Lista (2)');
  await site.listaLink.click();
  await expect(site.ticketLines).toHaveCount(2);
  await page.reload();
  await expect(site.ticketLines).toHaveCount(2);
  expect(await site.ticketIds()).toEqual([food, metro]);
});

const wrap = (value: unknown) => JSON.stringify({ v: 1, value });
const valid = {
  'sorso.v1.unit': wrap('case'),
  'sorso.v1.theme': wrap('dark'),
  'sorso.v1.compare': wrap([metro]),
  'sorso.v1.lista': wrap([{ id: food, addedAt: '2026-12-27T17:00:00.000Z' }]),
};

for (const [problem, key, broken, fallback, reason] of [
  ['bad JSON', 'unit', '{', 'L', 'Your price unit could not be read'],
  ['unknown unit', 'unit', wrap('tub'), 'L', 'Your price unit could not be read'],
  ['unknown theme', 'theme', wrap('green'), null, 'Your theme could not be read'],
  ['old version', 'compare', JSON.stringify({ v: 0, value: [food] }), [], 'Your comparison selection could not be read'],
  ['wrong type', 'lista', wrap({ id: food }), [], 'Your La Mia Lista could not be read'],
] as const) {
  // Traces to: L2-041.1, L2-041.2, L2-041.4
  test('isolated storage repair for ' + problem + ' warns only once', async ({ page }) => {
    const site = new Site(page);
    const name = 'sorso.v1.' + key;
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(data => {
      if (localStorage.length === 0) {
        for (const [key, value] of Object.entries(data)) localStorage.setItem(key, value);
      }
    }, { ...valid, [name]: broken });
    await site.open();
    await expect(site.storageReset).toContainText(reason);
    if (key !== 'lista') await expect(site.storageReset).toContainText('Your list is unchanged.');
    const repaired = { ...valid, [name]: wrap(fallback) };
    expect(await page.evaluate(() => ({ ...localStorage }))).toEqual(repaired);
    await page.reload();
    await expect(site.heroPrice).toHaveText(key === 'unit' ? '$0.27' : '$3.29');
    await expect(site.documentRoot).toHaveAttribute('data-theme', key === 'theme' ? 'light' : 'dark');
    await expect(site.storageReset).toHaveCount(0);
    expect(await page.evaluate(() => ({ ...localStorage }))).toEqual(repaired);
  });
}

// Traces to: L2-041.3
test('list repair filters and deduplicates before the three and thirty entry limits', async ({ page }) => {
  const site = new Site(page);
  const extras = Array.from({ length: 30 }, (_, i) => 'retired-' + i);
  const ids = [metro, food, 'foodbasics-irresistible-sparkling-6x1l-444', 'metro-irresistible-sparkling-6x1l-549', ...extras];
  const lines = ids.map(id => ({ id, addedAt: '2026-12-27T17:00:00.000Z' }));
  const compare = [null, 'bad id', metro, metro, 3, food, ...ids.slice(2)];
  const ticket = [
    null, { id: food, addedAt: 'bad' }, { ...lines[0], id: 'bad id' }, lines[0],
    { id: metro, addedAt: '2026-12-27T17:00:01.000Z' }, ...lines.slice(1),
  ];
  await page.addInitScript(({ compare, ticket }) => {
    if (localStorage.length) return;
    localStorage.setItem('sorso.v1.compare', compare);
    localStorage.setItem('sorso.v1.lista', ticket);
  }, { compare: wrap(compare), ticket: wrap(ticket) });
  await site.open('/compare');
  await expect(site.comparisonProducts).toHaveCount(3);
  expect(await site.savedComparison()).toEqual(ids.slice(0, 3));
  await site.listaLink.click();
  await expect(site.ticketLines).toHaveCount(30);
  expect(await site.savedTicket()).toEqual(lines.slice(0, 30));
  await page.reload();
  await expect(site.ticketLines).toHaveCount(30);
  expect(await site.ticketIds()).toEqual(ids.slice(0, 30));
  expect(await site.savedComparison()).toEqual(ids.slice(0, 3));
});

for (const width of [360, 1280]) {
  // Traces to: L2-043.1, L2-043.2, L2-043.3
  test('held catalog shows one busy message and a stable, still placeholder at ' + width, async ({ page }) => {
    const site = new Site(page);
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const release = await site.holdCatalog();
    let readShift: () => Promise<number>;
    try {
      await expect(site.homeBusy).toHaveCount(1);
      await expect(site.placeholders).toHaveCount(2);
      await expect(site.placeholders.first()).toContainText('Best Buy of the Week');
      await expect(site.homeStatus('Loading the prices')).toHaveCount(1);
      await expect(site.heroPrice).toHaveCount(0);
      for (const item of await site.placeholders.all()) {
        await expect(item).not.toContainText(/\$\s*\d|\d+\.\d\d/);
        expect(await item.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
      }
      readShift = await site.watchLayout();
    } finally {
      await release();
    }
    await expect(site.homeBusy).toHaveCount(0);
    await expect(site.placeholders).toHaveCount(0);
    await expect(site.homeStatus('Loading the prices')).toHaveCount(0);
    await expect(site.homeStatus('Prices loaded')).toHaveCount(1);
    await expect(site.heroPrice).toHaveText('$0.27');
    await expect(site.rankedRows).toHaveCount(5);
    await site.settle();
    expect(await readShift()).toBeLessThanOrEqual(0.1);
  });
}

// Traces to: L2-043.4, L2-054.1
test('a shopper can calculate a pack during loading and then read the prices', async ({ page }) => {
  const site = new Site(page);
  const release = await site.holdCatalog();
  try {
    await site.checkWhileLoading.press('Enter');
    await expect(site.localPrice).toBeFocused();
    await site.localPrice.fill('5.75');
    await site.localPack.selectOption({ label: '12 × 355 mL cans' });
    await expect(site.localResult).toHaveText('$1.35 per L');
    await expect(site.heroPrice).toHaveCount(0);
    expect(await site.privilegedControls()).toEqual([]);
  } finally {
    await release();
  }
  await expect(site.heroPrice).toHaveText('$0.27');
  await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
  await expect(site.localResult).toHaveCount(0);
});

const catalogRequest = '**/data/catalog.*.json';
const loadWarning = /^console warning: sorso: the price catalog did not load \(/;
const transportError = /^console error: Failed to load resource: .*\/data\/catalog\.[\w-]+\.json\)$/;

for (const [fault, reason] of [
  [404, 'HTTP 404'], [500, 'HTTP 500'], ['network', 'the request failed'],
  ['json', 'the file is not JSON'], ['timeout', 'no answer in 10 seconds'],
] as const) {
  // Traces to: L2-046.1, L2-046.2, L2-059.3
  test('catalog failure recovers without reloading after ' + fault, async ({ page, guard }) => {
    const site = new Site(page);
    const messages: string[] = [];
    guard.allow(loadWarning);
    guard.allow(transportError);
    page.on('console', message => { if (message.text().startsWith('sorso:')) messages.push(message.text()); });
    const gate = Promise.withResolvers<void>();
    let calls = 0;
    await page.route(catalogRequest, async route => {
      if (++calls > 1) return route.continue();
      if (typeof fault === 'number') return route.fulfill({ status: fault });
      if (fault === 'network') return route.abort('failed');
      if (fault === 'json') return route.fulfill({ contentType: 'application/json', body: '{not-a-price-list' });
      await gate.promise;
      await route.abort('timedout');
    });
    const loading = site.open();
    try {
      if (fault === 'timeout') {
        await expect(site.homeBusy).toBeVisible();
        await page.clock.fastForward(10_000);
      }
      await expect(site.heading).toHaveText('The list didn’t arrive');
      await expect(site.loadAlert).toContainText('The price list failed to load.');
      await expect(site.heroPrice).toHaveCount(0);
      await expect(site.rankedRows).toHaveCount(0);
      expect(messages).toEqual(['sorso: the price catalog did not load (' + reason + ')']);
    } finally {
      gate.resolve();
      await loading;
    }
    const original = await page.evaluateHandle(() => document);
    await site.retryLoad.press('Enter');
    await expect(site.heroPrice).toHaveText('$0.27');
    await expect(site.heading).toBeFocused();
    expect(await original.evaluate(previous => previous === document)).toBe(true);
    expect(calls).toBe(2);
    expect(messages).toHaveLength(1);
  });
}

// Traces to: L2-046.3, L2-046.4
test('offline start retries once on return and keeps prices through another disconnection', async ({ page, context, guard }) => {
  const site = new Site(page);
  guard.allow(loadWarning);
  guard.allow(transportError);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false });
  });
  let calls = 0;
  await page.route(catalogRequest, route => ++calls === 1 ? route.abort('internetdisconnected') : route.continue());
  await site.open();
  await expect(site.heading).toHaveText('No signal at the banco');
  await expect(site.loadAlert).toContainText('You are offline.');
  await expect(site.heroPrice).toHaveCount(0);
  expect(calls).toBe(1);
  const original = await page.evaluateHandle(() => document);
  await page.evaluate(() => {
    Reflect.deleteProperty(navigator, 'onLine');
    window.dispatchEvent(new Event('online'));
  });
  await expect(site.heroPrice).toHaveText('$0.27');
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await page.keyboard.press('Tab');
  await expect(site.documentRoot).toHaveAttribute('data-offline-ready', '');
  await expect(site.rankedRows).toHaveCount(5);
  await site.settle();
  expect(calls).toBe(2);
  await context.setOffline(true);
  try {
    await expect(site.offlineNotice).toBeVisible();
    await site.unit('24-pack').click();
    await expect(site.heroPrice).toHaveText('$3.29');
    await expect(site.rankedRows).toHaveCount(5);
    expect(await original.evaluate(previous => previous === document)).toBe(true);
  } finally {
    await context.setOffline(false);
  }
  await expect(site.offlineNotice).toHaveCount(0);
  expect(calls).toBe(2);
});

// Traces to: L2-046.5
test('a deferred radar failure leaves prices usable and retries just the map', async ({ page, guard }) => {
  guard.allow(/^console error: ERROR Error: Test only: radar bearing unavailable\s+at Math\.atan2 /);
  const site = new Site(page);
  let calls = 0;
  await page.route(catalogRequest, route => { calls++; return route.continue(); });
  await page.addInitScript(() => {
    const original = Math.atan2;
    Math.atan2 = () => {
      Math.atan2 = original;
      throw new Error('Test only: radar bearing unavailable');
    };
  });
  await site.open('/#radar');
  const original = await page.evaluateHandle(() => document);
  await expect(site.failedSection).toContainText('Store radar could not be shown.');
  await expect(site.failedSection).toContainText('The rest of the page works.');
  await expect(site.pins).toHaveCount(0);
  await site.unit('24-pack').click();
  await expect(site.heroPrice).toHaveText('$3.29');
  await site.retrySection.click();
  await expect(site.pins).toHaveCount(8);
  await expect(site.failedSection).toHaveCount(0);
  await expect(site.radarAmount).toHaveText('$3.29');
  expect(await original.evaluate(previous => previous === document)).toBe(true);
  expect(calls).toBe(1);
});

// Traces to: L2-046.6
test('sticker calculation works after a failed load, flags bad input and never guesses a winner', async ({ page, context, guard }) => {
  const site = new Site(page);
  guard.allow(loadWarning);
  guard.allow(transportError);
  let calls = 0;
  await page.route(catalogRequest, route => { calls++; return route.fulfill({ status: 500 }); });
  await site.open();
  await expect(site.loadAlert).toBeVisible();
  await context.setOffline(true);
  try {
    await site.localPack.selectOption({ label: '40 × 500 mL' });
    await site.localPrice.fill('5.39');
    await expect(site.localResult).toHaveText('$0.27 per L');
    await site.localPrice.fill('5,39');
    await expect(site.localPrice).toHaveAttribute('aria-invalid', 'true');
    await expect(site.localResult).toContainText('Price: enter 0.01 to 10000.00');
    await expect(site.localResult).not.toContainText('$0.27');
    await site.localPrice.fill('5.39');
    await expect(site.localPrice).toHaveAttribute('aria-invalid', 'false');
    await expect(site.localResult).toHaveText('$0.27 per L');
    await expect(site.heroPrice).toHaveCount(0);
    await expect(site.rankedRows).toHaveCount(0);
    expect(calls).toBe(1);
  } finally {
    await context.setOffline(false);
  }
});


// Traces to: L2-064.4, L2-046.4
test('lasting notices explain available actions before navigation on every direct page', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(storageProblem);
  await page.emulateMedia({ colorScheme: 'light' });
  guard.allow(/^console error: .*status of 404.*\/nowhere\)$/);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
    Object.defineProperty(navigator, 'onLine', { value: false });
  });
  await site.open('/', '2027-01-04T10:00:00-05:00');
  for (const path of ['/', '/guide', '/chat', '/compare', '/lista', '/deal/' + food, '/nowhere']) {
    if (path !== '/') await page.goto(path);
    await expect(site.noticeItems, path).toHaveCount(3, { timeout: 2000 });
    expect(await site.noticesFirst()).toBe(true);
    await expect(site.noticeItems.first()).toHaveCSS('background-color', 'rgb(9, 41, 58)');
    await expect(site.noticeItems).toContainText([
      'Prices shown are the last ones loaded. Source and map links need a connection.',
      'Data was last checked on Dec 27, 2026. Confirm any price in store before you go.',
      'This browser is blocking or out of storage. Everything works until you close the tab.',
    ]);
    await expect(site.noticeActions).toHaveCount(1);
    await expect(site.noticeActions).toHaveAccessibleName('Dismiss notice: Your choices will not be saved.');
    await site.dismissUnsaved.press('Enter');
    await expect(site.noticeItems).toHaveCount(2);
    await expect(site.offlineNotice).toBeVisible();
    await expect(site.staleNotice).toBeVisible();
  }
});


for (const colorScheme of ['light', 'dark'] as const) {
  // Traces to: L2-064.5
  test('stacked notices keep the whole heading above the tabs in ' + colorScheme, async ({ page, guard }) => {
    const site = new Site(page);
    await page.setViewportSize({ width: 360, height: 640 });
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    guard.allow(storageProblem);
    guard.allow(/^console error: .*status of 404.*\/nowhere\)$/);
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Denied', 'SecurityError'); } });
      Object.defineProperty(navigator, 'onLine', { value: false });
    });
    await site.open('/deal/' + food, '2027-01-04T10:00:00-05:00');
    for (const path of ['', '/', '/guide', '/compare', '/lista', '/chat', '/nowhere']) {
      if (path) await page.goto(path);
      await expect(site.noticeItems).toHaveCount(3);
      await expect(site.heading).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect.poll(() => site.noticeLayout(), { message: path || 'expired deal', timeout: 1700 })
        .toEqual({ stacked: true, heading: true, fits: true });
    }
  });
}


// Traces to: L2-064.6 (part), L2-040.1, L2-040.3
test('a new storage refusal gets a fresh notice after a dismissed failure recovers', async ({ page, guard }) => {
  guard.allow(storageProblem);
  const site = new Site(page);
  const warnings: string[] = [];
  page.on('console', message => { if (message.type() === 'warning') warnings.push(message.text()); });
  await site.open();
  await expect(site.heroPrice).toBeVisible();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    let count = 0;
    Storage.prototype.setItem = function(key, value) {
      if (key === 'sorso.v1.unit' && ++count % 2) throw new DOMException('Full', 'QuotaExceededError');
      original.call(this, key, value);
    };
  });
  await site.unit('24-pack').click();
  await expect(site.unsavedNotice).toBeVisible();
  await site.dismissUnsaved.click();
  await site.unit('500 mL').click();
  await expect(site.unsavedNotice).toHaveCount(0);
  await site.unit('24-pack').click();
  await expect(site.unsavedNotice).toBeVisible({ timeout: 1400 });
  await site.unit('500 mL').click();
  await expect(site.unsavedNotice).toHaveCount(0);
  await page.reload();
  await expect(site.heroPrice).toHaveText('$0.14');
  expect(warnings).toEqual([warning]);
});


// Traces to: L2-064.6, L2-046.4
test('resolving one lasting notice preserves the others and the open page', async ({ page, guard }) => {
  guard.allow(storageProblem);
  const site = new Site(page);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Denied', 'SecurityError'); } });
  });
  await site.open('/guide', '2027-01-04T10:00:00-05:00');
  const original = await page.evaluateHandle(() => document);
  await expect(site.staleNotice).toBeVisible();
  await expect(site.heading).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await expect(site.noticeItems).toHaveCount(3);
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(site.offlineNotice).toHaveCount(0);
  await expect(site.staleNotice).toBeVisible();
  await expect(site.unsavedNotice).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await expect(site.noticeItems).toHaveCount(3);
  // A clock correction makes the same fixture current again without a fetch.
  await page.clock.setSystemTime(new Date('2026-12-27T12:00:00-05:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(site.staleNotice).toHaveCount(0, { timeout: 1800 });
  await expect(site.offlineNotice).toBeVisible();
  await expect(site.unsavedNotice).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(site.noticeItems).toHaveCount(1);
  await expect(site.unsavedNotice).toBeVisible();
  await expect(page).toHaveURL('/guide');
  expect(await original.evaluate(previous => previous === document)).toBe(true);
});
