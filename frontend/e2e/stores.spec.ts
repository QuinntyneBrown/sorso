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

// Traces to: L2-019.2, L2-023.3
test('radar plots north above the origin and east to the right with straight-line rings', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#radar');
  await expect(site.radarMap).toHaveAccessibleName(/North is up/);
  await expect(site.mapLabels).toHaveText(['2 km', '5 km', 'N', 'L5A 4E6']);
  await expect(site.radarIntro).toContainText('Rings are straight-line distance; list distances are by road.');
  await expect(site.pins).toHaveCount(nearby.length);
  const positions = await site.pinPositions();
  for (const [i, store] of nearby.entries()) {
    const { lat, lon } = store.coordinates;
    expect(Math.sign(positions[i].x), store.name).toBe(Math.sign(lon - fixture.anchor.lon));
    expect(Math.sign(positions[i].y), store.name).toBe(Math.sign(fixture.anchor.lat - lat));
    await expect(site.pins.nth(i)).toHaveAccessibleName(/km straight-line/);
    await expect(site.radarStore(i)).toContainText(store.drivingKm.toFixed(2) + ' km');
  }
});

for (const action of ['click', 'Enter', 'Space']) {
  // Traces to: L2-019.3, L2-019.6, L2-020.2 (part)
  test('phone radar supports ' + action + ' from the map and the list', async ({ page }) => {
    const site = new Site(page);
    await page.setViewportSize({ width: 360, height: 800 });
    await site.open('/#radar');
    await expect(site.radarHeading).toBeFocused();
    await expect(site.pins).toHaveCount(8);
    await expect(site.radarRows).toHaveCount(8);
    for (const [i, store] of nearby.entries()) {
      await expect(site.radarStore(i)).toBeVisible();
      await expect(site.radarStore(i)).toBeEnabled();
      await expect(site.radarStore(i)).toContainText(nameOf(store));
    }
    const i = action === 'click' ? 0 : action === 'Enter' ? 1 : 7;
    for (const control of [site.pins.nth(i), site.radarStore(i)]) {
      if (action === 'click') await control.click();
      else await control.press(action);
      await expect(site.dialog).toHaveAccessibleName(nameOf(nearby[i]));
      await expect(page).toHaveURL('/store/' + nearby[i].id);
      await site.closeDialog.click();
      await expect(page).toHaveURL('/#radar');
      await expect(control).toBeFocused();
    }
  });
}

for (const [width, dismiss] of [[360, 'Escape'], [1280, 'Close'], [1280, 'backdrop']] as const) {
  // Traces to: L2-020.1, L2-020.2
  test('dossier confines focus and restores it on ' + dismiss + ' at ' + width, async ({ page }) => {
    const site = new Site(page);
    await page.setViewportSize({ width, height: 800 });
    await site.open('/#radar');
    await expect(site.radarHeading).toBeFocused();
    const opener = site.radarStore(0);
    await opener.press('Enter');
    await expect(site.dialog).toHaveAccessibleName(nameOf(nearby[0]));
    expect(await site.dialog.evaluate(dialog => dialog.matches(':modal'))).toBe(true);
    await expect(site.dossierTitle).toBeFocused();
    await expect(site.body).toHaveCSS('overflow-y', 'hidden');
    const before = await page.evaluate(() => scrollY);
    await page.mouse.move(3, 3);
    await page.mouse.wheel(0, -400);
    await page.keyboard.press('Tab');
    await expect(site.closeDialog).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(site.appleDirections).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(site.closeDialog).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(before);
    if (dismiss === 'Escape') await page.keyboard.press('Escape');
    else if (dismiss === 'Close') await site.closeDialog.click();
    else await site.clickBackdrop();
    await expect(page).toHaveURL('/#radar');
    await expect(site.dialog).toHaveCount(0);
    await expect(opener).toBeFocused();
    await expect(site.body).not.toHaveCSS('overflow-y', 'hidden');
  });
}

// Traces to: L2-020.3
test('dossier navigation opens No Frills over prices on direct entry', async ({ page }) => {
  const site = new Site(page);
  await site.open('/store/nofrills-vitos');
  await expect(site.dialog).toHaveAccessibleName("Vito's No Frills");
  await expect(site.dossierTitle).toBeFocused();
  await expect(site.heroPrice).toHaveText('$0.27');
  await site.closeDialog.click();
  await expect(page).toHaveURL('/');
  await expect(site.dialog).toHaveCount(0);
  await expect(site.heading).toBeFocused();
});

// Traces to: L2-020.4
test('dossier navigation preserves expanded rows and their opener on Back', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#leaderboard');
  await expect(site.resultsHeading).toBeFocused();
  await site.showAllRanked.press('Enter');
  await expect(site.rankedRows).toHaveCount(9);
  const before = await site.rankedIds();
  const opener = site.rankedStore(5);
  await opener.press('Enter');
  await expect(site.dialog).toHaveAccessibleName("Vito's No Frills");
  await page.goBack();
  await expect(page).toHaveURL('/#leaderboard');
  await expect(site.dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  expect(await site.rankedIds()).toEqual(before);
});

// Traces to: L2-020.5, L2-047.6 (part)
test('dossier navigation takes an unknown store back to the focused store list', async ({ page, guard }) => {
  const site = new Site(page);
  guard.allow(/^console error: Failed to load resource: .*status of 404 .*\/store\/unknown\)$/);
  const response = await site.open('/store/unknown');
  expect(response?.status()).toBe(404);
  await expect(site.heading).toHaveText('Store not found');
  await expect(page).toHaveTitle('Store not found · sorso', { timeout: 1600 });
  await expect(site.heading).toBeFocused();
  await expect(site.allStoresFromMissing).toHaveAttribute('href', '/#radar');
  await site.allStoresFromMissing.press('Enter');
  await expect(page).toHaveTitle('Best Buy of the Week · sorso');
  await expect(site.radarHeading).toBeFocused();
  await expect(site.pins).toHaveCount(nearby.length);
});

const minutes = ({ min, max }: { min: number; max: number }) => min + '–' + max + ' min';
const checked = (date: string) => new Intl.DateTimeFormat('en-CA', {
  year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
}).format(Date.parse(date));

for (const store of nearby) {
  // Traces to: L2-021.1, L2-021.5, L2-023.1, L2-023.2, L2-035.2
  test('dossier facts match ' + store.id, async ({ page }) => {
    const site = new Site(page);
    await site.open('/store/' + store.id);
    await expect(site.dialog).toHaveAccessibleName(nameOf(store));
    await expect(site.dossierSection('Address')).toContainText(store.address);
    await expect(site.dossierPhone).toHaveText(store.phone);
    await expect(site.dossierPhone).toHaveAttribute('href', 'tel:' + store.phone.replace(/\D/g, ''));
    const hours = site.dossierSection('Regular hours');
    await expect(hours).toContainText(store.hours);
    await expect(hours).toContainText('As checked on ' + checked(store.verifiedDate) + '. ' + store.holidayNote);
    await expect(site.dialog).not.toContainText(/open now/i);
    await expect(site.dossierSection('In the water aisle')).toContainText(store.tips);
    await expect(site.dossierSection('Flyer cycle')).toContainText(store.flyerCycle);
    await expect(site.dossierFact('drive')).toHaveText(minutes(store.driveMin) + ' (estimate)');
    const walk = store.walkNote ? ' (or ' + store.walkNote + ')' : '';
    await expect(site.dossierFact('transit')).toHaveText(minutes(store.transitMin) + walk + ' (estimate)');
    await expect(site.dossierFact('route')).toHaveText(store.transitRoute);
    await expect(site.dossierFact('road-distance')).toHaveText(store.drivingKm.toFixed(2) + ' km');
    await expect(site.dialog).toContainText('Store details checked on ' + checked(store.verifiedDate));
    expect(await site.dossierSources.evaluateAll(nodes => nodes.map(node => node.getAttribute('href'))))
      .toEqual(store.sourceUrls);

    // Independently scale integer sticker cents to a litre. A missing size keeps the original price.
    const offers = fixture.offers.filter(offer => offer.storeId === store.id);
    for (const offer of offers) {
      const row = site.dossierOffer(offer.id);
      const sticker = Math.round(offer.price * 100);
      const ml = offer.volumeMl?.min;
      const cents = ml ? Math.floor((sticker * 2000 + ml) / (2 * ml)) : sticker;
      await expect(site.dossierAmount(offer.id)).toHaveText('$' + (cents / 100).toFixed(2));
      await expect(row).toContainText('$' + offer.price.toFixed(2) + ' for ' + offer.advertisedUnit);
      await expect(row).toContainText(checked(offer.verifiedAt.slice(0, 10)));
      await expect(site.dossierOfferSource(offer.id)).toHaveAttribute('href', offer.sourceUrl);
    }
  });
}

for (const store of nearby) {
  // Traces to: L2-021.2
  test('dossier offer groups show all current prices for ' + store.id, async ({ page }) => {
    const site = new Site(page);
    await site.open('/store/' + store.id);
    await expect(site.dialog).toHaveAccessibleName(nameOf(store));
    const offers = fixture.offers.filter(offer => offer.storeId === store.id);
    await expect(site.dossierOffers()).toHaveCount(offers.length);
    await expect(site.dossierSection('Starting soon')).toHaveCount(0);
    await expect(site.dossierSection('Expired or stale')).toHaveCount(0);
    for (const offer of offers) {
      const row = site.dossierOffer(offer.id);
      await expect(row).toContainText(offer.productName);
      await expect(row).toContainText('$' + offer.price.toFixed(2) + ' for ' + offer.advertisedUnit);
      await expect(row).toContainText('Checked on ' + checked(offer.verifiedAt.slice(0, 10)));
      const status = offer.window ? 'Ends ' + checked(offer.window.to).split(',')[0] : 'Shelf price, confirm in store';
      await expect(row).toContainText(status);
      await expect(site.dossierOfferSource(offer.id)).toHaveAttribute('href', offer.sourceUrl);
    }
  });
}

// Traces to: L2-021.2
test('dossier offer groups move a flyer from upcoming to current to expired', async ({ page }) => {
  const site = new Site(page);
  // Use a one-day fixture window after the recorded check. A slow clock cannot predate verification.
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    const flyer = json.offers.find((offer: { id: string }) => offer.id === 'metro-eska-spring-24x500-599');
    flyer.window.from = flyer.window.to;
    await route.fulfill({ json });
  });
  await site.open('/store/metro-iona');
  await expect(site.dossierOffers('Starting soon')).toHaveCount(1);
  await expect(site.dossierOffers('Starting soon')).toContainText('Eska Spring Water');
  await expect(site.dossierOffers()).toHaveCount(2);
  await page.clock.fastForward(3 * 86_400_000);
  await expect(site.dossierOffers()).toHaveCount(3);
  await expect(site.dossierSection('Starting soon')).toHaveCount(0);
  await page.clock.fastForward(86_400_000);
  await expect(site.dossierOffers('Expired or stale')).toHaveCount(1);
  await expect(site.dossierOffers('Expired or stale')).toContainText('Eska Spring Water');
  await expect(site.dossierOffers('Expired or stale')).toContainText('Expired Dec 30');
  await expect(site.dossierOffers()).toHaveCount(2);
});

// Traces to: L2-021.3
test('unavailable dossier facts show the Costco audit without a substitute price', async ({ page }) => {
  const site = new Site(page);
  const costco = nearby.find(store => store.id === 'costco-dundas-e')!;
  await site.open('/store/' + costco.id);
  const offers = site.dossierSection('Water offers here');
  await expect(offers).toContainText('No price found.');
  await expect(offers).toContainText(costco.auditNote);
  await expect(site.dossierOffers()).toHaveCount(0);
  await expect(site.dossierAmounts).toHaveCount(0);
  await expect(site.dossierSaves).toHaveCount(0);
});

// Traces to: L2-021.4, L2-021.5
test('unavailable dossier facts prompt a call for unpublished hours', async ({ page }) => {
  const site = new Site(page);
  const store = nearby[0];
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.stores.find((row: { id: string }) => row.id === store.id).hours = null;
    await route.fulfill({ json });
  });
  await site.open('/store/' + store.id);
  const hours = site.dossierSection('Regular hours');
  await expect(hours).toContainText('Not published — call the store');
  await expect(hours).toContainText(checked(store.verifiedDate));
  await expect(hours).not.toContainText(store.hours);
  await expect(site.dossierPhone).toHaveText(store.phone);
  await expect(site.dialog).not.toContainText(/open now/i);
});

for (const store of nearby) {
  // Traces to: L2-022.1, L2-022.2, L2-022.3, L2-022.4
  test('dossier directions use only the public route for ' + store.id, async ({ page, context, guard }) => {
    const site = new Site(page);
    const origin = 'L5A 4E6, Mississauga, ON';
    await site.open('/store/' + store.id);
    await expect(site.dialog).toHaveAccessibleName(nameOf(store));
    for (const [link, provider, base, params] of [
      [site.googleDirections, 'Google Maps', 'https://www.google.com/maps/dir/', { api: '1', origin, destination: store.address }],
      [site.appleDirections, 'Apple Maps', 'https://maps.apple.com/', { saddr: origin, daddr: store.address }],
    ] as const) {
      await expect(link).toHaveAccessibleName('Directions to ' + nameOf(store) + ' in ' + provider);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      const url = new URL((await link.getAttribute('href'))!);
      expect(url.origin + url.pathname).toBe(base);
      expect(url.search).toContain(encodeURIComponent(store.address));
      expect([...url.searchParams.entries()]).toEqual(Object.entries(params));
      expect(url.hash).toBe('');
      // Only the explicitly requested navigation is permitted. Never call the provider.
      guard.allow(new RegExp('^request: GET ' + RegExp.escape(url.href) + '$'));
      await context.route(candidate => candidate.href === url.href, route =>
        route.fulfill({ contentType: 'text/html', body: '<title>Local map fixture</title>' }), { times: 1 });
      const opened = context.waitForEvent('page');
      await link.click();
      const tab = await opened;
      await expect(tab).toHaveTitle('Local map fixture');
      expect(await tab.evaluate(() => [window.opener === null, document.referrer])).toEqual([true, '']);
      await tab.close();
    }
    expect(await guard.problems()).toEqual([]);
  });
}


// Traces to: L2-035.1, L2-021.1 (part), L2-021.4, L2-061.8 (part)
test('missing phone and hours keep the store usable without a broken call action', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    const store = json.stores.find((row: { id: string }) => row.id === 'metro-iona');
    delete store.phone;
    store.hours = null;
    await route.fulfill({ json });
  });
  await site.open('/store/metro-iona');
  await expect(site.dossierTitle).toContainText('Metro', { timeout: 2000 });
  await expect(site.dossierPhone).toHaveCount(0);
  await expect(site.dossierSection('Regular hours')).toContainText('Phone number not published.');
  await expect(site.dossierSection('Regular hours')).toContainText('Not published');
  await expect(site.dossierOffers()).toHaveCount(3);
  await page.goto('/chat');
  await site.ask('Phone for Metro?');
  await expect(site.answer).toContainText('Phone number not published.');
  await expect(site.answer).not.toContainText(/undefined|null|Call .* at \./);
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/metro-iona');
});


// Traces to: L2-047.6, L2-020.4
test('a dossier restores its opener on dismissal and focuses the card on navigation', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.heroDossier.press('Enter');
  await expect(site.dossierTitle).toBeFocused();
  await expect(page).toHaveTitle('Food Basics & Pharmacy · sorso');
  await page.keyboard.press('Escape');
  await expect(site.heroDossier).toBeFocused();
  await expect(page).toHaveTitle('Best Buy of the Week · sorso');

  await site.heroDossier.press('Enter');
  const id = 'foodbasics-selection-spring-24x500-329';
  await site.dossierDeal(id).press('Enter');
  await expect(page).toHaveURL('/deal/' + id);
  await expect(page).toHaveTitle('Deal card · sorso');
  await expect(site.dialog).toHaveCount(0);
  await expect(site.heading).toContainText('Food Basics');
  await expect(site.heading).toBeFocused({ timeout: 1500 });
});

// Traces to: L2-005.2, L2-005.3
test('unpriced stores use the check dates and sources for the reasons shown', async ({ page }) => {
  const site = new Site(page);
  await site.open('/', '2026-12-31T12:00:00-05:00');
  await expect(site.unpricedRows).toHaveCount(3);
  await expect(site.unpricedButtons).toHaveText([
    /Food Basics & Pharmacy/, /Walmart Supercentre/, /Costco Wholesale/,
  ]);
  await expect(site.unpricedRows.nth(0)).toContainText('Last flyer expired Dec 30. Checked Dec 27, 2026.', { timeout: 1300 });
  await expect(site.unpricedRows.nth(1)).toContainText('Last price is stale. Checked Dec 23, 2026.');
  await expect(site.unpricedRows.nth(2)).toContainText('No price found. Checked Dec 24, 2026.');
  expect(await site.unpricedList.innerText()).not.toContain('$');
  await expect(site.auditNote).toBeHidden();
  await site.auditSummary.press('Enter');
  const store = fixture.stores.find(s => s.id === 'costco-dundas-e')!;
  await expect(site.auditNote).toHaveText(store.auditNote);
  const flyer = fixture.offers.find(o => o.id === 'foodbasics-selection-spring-24x500-329')!;
  const shelf = fixture.offers.find(o => o.id === 'walmart-shelf-water-24x500-348')!;
  for (const [index, source] of [flyer.sourceUrl, shelf.sourceUrl, store.sourceUrls[0]].entries()) {
    await expect(site.unpricedSources.nth(index)).toHaveAttribute('href', source);
    await site.unpricedButtons.nth(index).press('Enter');
    await expect(site.dialog).toHaveAccessibleName([/Food Basics/, /Walmart/, /Costco/][index]);
    await page.keyboard.press('Escape');
    await expect(site.dossierHost).toHaveCount(0);
    await expect(site.unpricedButtons.nth(index)).toBeFocused();
  }
});

// Traces to: L2-007.2
test('unmeasured chains stay audit notes without pins, stores or offers', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await site.showAllRanked.click();
  await site.showAllUnranked.click();
  await site.revealRadar();
  await expect(site.pins).toHaveCount(8);
  await expect(site.radarRows).toHaveCount(8);
  await expect(site.visibleOffers).toHaveCount(16);
  const options = await site.storeChoiceNames();
  expect(options).toHaveLength(9);
  await site.radarKey.press('Enter');
  for (const note of fixture.notes) {
    expect(options.join(' ')).not.toContain(note.storeName);
    await expect(site.excludedStores).toContainText(note.storeName + '. ' + note.text);
    await expect(site.radarPin(note.storeName)).toHaveCount(0);
    for (const list of [site.radarRows, site.visibleOffers]) {
      expect((await list.allTextContents()).join(' ')).not.toContain(note.storeName);
    }
  }
});

// Traces to: L2-005.4 (part), L2-005.5
test('closed stores disappear and regional names remain qualified in price and store controls', async ({ page }) => {
  const site = new Site(page);
  const id = 'metro-eska-spring-24x500-599';
  const branch = fixture.offers.find(o => o.id === id)!.storeId;
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    for (const store of json.stores) {
      if (store.id === 'foodbasics-hurontario') store.status = 'closed';
      if (store.id === branch) {
        store.status = 'regional_outside_mississauga';
        store.inMississauga = false;
      }
    }
    await route.fulfill({ json });
  });
  await site.open();
  await expect(site.coverage).toContainText('7 stores checked');
  await expect(site.heroStore).toHaveCount(0);
  await expect(site.unpricedList).not.toContainText('Food Basics');
  await expect(site.count).toHaveText('13 offers: 7 ranked, 6 unranked');
  await site.showAllRanked.click();
  await site.showAllUnranked.click();
  expect((await site.visibleOffers.allTextContents()).join(' ')).not.toContain('Food Basics');
  const options = (await site.storeChoiceNames()).join(' ');
  expect(options).not.toContain('Food Basics');
  expect(options).toContain('Metro (Outside Mississauga)');
  await site.revealRadar();
  await expect(site.pins).toHaveCount(7);
  await expect(site.radarRows).toHaveCount(7);
  await expect(site.radarPin('Food Basics')).toHaveCount(0);
  expect((await site.radarRows.allTextContents()).join(' ')).not.toContain('Food Basics');
  await expect(site.regionalRow).toContainText('Outside Mississauga');
  await expect(site.radarPin('Metro')).toHaveAccessibleName(/Outside Mississauga/);
  await expect(site.offerStore(id)).toHaveAccessibleName(/Outside Mississauga/, { timeout: 1300 });
  await site.offerStore(id).press('Enter');
  await expect(site.dialog).toContainText('Outside Mississauga');
});

// Traces to: L2-019.4, L2-029.1 (part), L2-029.4
test('the lowest price at each radar store has its own Toronto date and listing', async ({ page }) => {
  const site = new Site(page);
  const selected = [
    'freshco-shelf-aquafina-24x500-999', 'foodbasics-selection-spring-24x500-329',
    'metro-eska-spring-24x500-599', 'loblaws-shelf-spring-24x500-399',
    'nofrills-shelf-spring-24x500-298', 'rcss-shelf-spring-24x500-329',
    'walmart-shelf-water-24x500-348',
  ];
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    // Encode the same instant on the following calendar day, keeping Toronto unchanged.
    const record = json.offers.find((offer: { id: string }) => offer.id === selected[0]);
    record.verifiedAt = new Date(Date.parse(record.verifiedAt) + 14 * 3_600_000).toISOString().replace('Z', '+14:00');
    await route.fulfill({ json });
  });
  await site.open('/#radar');
  await expect(site.radarSources).toHaveCount(7, { timeout: 1700 });
  for (const [index, id] of selected.entries()) {
    const offer = fixture.offers.find(o => o.id === id)!;
    const date = new Date(offer.verifiedAt).toLocaleDateString('en-CA', {
      timeZone: 'America/Toronto', day: 'numeric', month: 'short', year: 'numeric',
    });
    const link = site.radarSource(index);
    await expect(site.radarRows.nth(index)).toContainText('Checked on ' + date);
    await expect(link).toHaveAccessibleName('Source for ' + offer.productName + ' at ' + nameOf(nearby[index]));
    await expect(link).toHaveAttribute('href', offer.sourceUrl!);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    if (offer.verification === 'chain_shelf_price') {
      await expect(site.radarRows.nth(index)).toContainText('Shelf price, confirm in store');
    }
  }
  await expect(site.radarSource(7)).toHaveCount(0);
  await expect(site.radarRows.last()).toContainText('No current price');
});

// Traces to: L2-001.2 (part), L2-019.4, L2-029.1 (part)
test('the radar flyer keeps its own terms and listing beside a cheaper chain observation', async ({ page }) => {
  const site = new Site(page);
  const winner = fixture.offers.find(o => o.id === 'foodbasics-selection-spring-24x500-329')!;
  const shelf = fixture.offers.find(o => o.id === 'nofrills-shelf-spring-24x500-298')!;
  const terms = 'Test only · Use the membership card at checkout';
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    // Combine two existing records at one test store without changing either price.
    const observation = json.offers.find((o: { id: string }) => o.id === shelf.id);
    observation.storeId = winner.storeId;
    json.offers.find((o: { id: string }) => o.id === winner.id).memberCondition = terms;
    await route.fulfill({ json });
  });
  await site.open('/#radar');
  await expect(site.radarFlyerSource).toHaveAttribute('href', winner.sourceUrl!, { timeout: 1700 });
  await expect(site.radarFlyerSource).toHaveAttribute('target', '_blank');
  await expect(site.radarFlyerSource).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(site.radarBest).toContainText('Ends Dec 30');
  await expect(site.radarBest).toContainText(terms);
  await expect(site.radarBest).toContainText('Checked on Dec 27, 2026');
  await expect(site.radarBest).not.toContainText('Shelf price');
  await expect(site.radarSource(1)).toHaveAttribute('href', shelf.sourceUrl!);
  await expect(site.radarRows.nth(1)).toContainText('Shelf price, confirm in store');
  await expect(site.radarRows.nth(1)).toContainText('Checked on Dec 24, 2026');
  await page.setViewportSize({ width: 360, height: 760 });
  expect(await site.overflow()).toBe(0);
});

// Traces to: L2-019.1, L2-019.2, L2-019.6
test('the radar shows scaled rings, a drop, a double winner and a dashed diamond', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#radar');
  await expect(site.radarCrests).toHaveCount(2, { timeout: 1600 });
  await expect(site.radarDrop).toBeVisible();
  const radii = await site.radarCrests.evaluateAll(circles => circles.map(c => Number(c.getAttribute('r'))));
  expect(radii[1]).toBe(280);
  expect(radii[0] / radii[1]).toBeCloseTo(Math.sqrt(2 / 5), 4);
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(site.pinCircles(1)).toHaveCount(2);
    await expect(site.pinCircles(1).first()).toHaveCSS('fill', 'rgb(255, 224, 74)');
    await expect(site.pinCircles(0)).toHaveCSS('fill', 'rgb(239, 250, 255)');
    await expect(site.pinDiamond(7)).toBeVisible();
    for (const pin of await site.pins.all()) {
      const rect = (await pin.boundingBox())!;
      expect(Math.min(rect.width, rect.height)).toBeGreaterThanOrEqual(24);
    }
    expect(await site.overflow()).toBe(0);
  }
});

// Traces to: L2-019.3, L2-019.6
test('the focused radar pin and the matching store stay marked together', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#radar');
  await site.radarStore(1).hover();
  await expect(site.pinHalo(1)).toHaveCSS('stroke', 'rgb(255, 255, 255)', { timeout: 1400 });
  await site.radarHeading.hover();
  await expect(site.pinHalo(1)).toHaveCSS('stroke', 'rgba(0, 0, 0, 0)');
  await site.pins.nth(2).focus();
  await expect(site.pinHalo(2)).toHaveCSS('stroke', 'rgb(255, 255, 255)');
  await expect(site.radarStoreName(2)).toHaveCSS('text-decoration-line', 'underline');
  await site.pins.nth(2).press('Tab');
  await expect(site.pinHalo(2)).toHaveCSS('stroke', 'rgba(0, 0, 0, 0)');
  await expect(site.pinHalo(3)).toHaveCSS('stroke', 'rgb(255, 255, 255)');
  await site.radarStore(7).focus();
  await expect(site.pinHalo(7)).toHaveCSS('stroke', 'rgb(255, 255, 255)');
});

test.describe('touch radar', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 760 } });

  // Traces to: L2-019.3, L2-019.6
  test('a tap on a crowded pin reaches the same store as its list button', async ({ page }) => {
    const site = new Site(page);
    await site.open('/#radar');
    for (const i of [0, 1]) {
      for (const control of [site.pins.nth(i), site.radarStore(i)]) {
        await control.tap();
        await expect(site.dialog).toHaveAccessibleName(nameOf(nearby[i]));
        await site.closeDialog.tap();
        await expect(control).toBeFocused();
        await expect(site.pinHalo(i)).toHaveCSS('stroke', 'rgb(255, 255, 255)');
      }
    }
  });
});

// Traces to: L2-019.4, L2-023.1, L2-023.2
test('each store row pairs the road estimate and directions with the live unit and source', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#radar');
  await expect(site.storeFigures).toHaveCount(7, { timeout: 1500 });
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    for (const [i, store] of nearby.entries()) {
      const row = site.radarRows.nth(i);
      await expect(row).toContainText(store.drivingKm.toFixed(2) + ' km · ' + store.driveMin.min + '–' + store.driveMin.max + ' min drive (estimate)');
      const link = site.radarDirections(i);
      const url = new URL((await link.getAttribute('href'))!);
      expect(url.searchParams.get('destination')).toBe(store.address);
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(site.radarSource(i)).toHaveCount(store.id === 'costco-dundas-e' ? 0 : 1);
    }
    expect(await site.overflow()).toBe(0);
  }
  await site.unit('500 mL').click();
  await expect(site.storeFigures.nth(1)).toHaveText('$0.14');
  await expect(site.radarRows.nth(1)).toContainText('per 500 mL');
  await expect(site.radarRows.last()).toContainText('No current price');
});


// Traces to: L2-023.3, L2-007.2
test('the radar key explains distances and excluded stores from the keyboard', async ({ page }) => {
  const site = new Site(page);
  await site.open('/#radar');
  await expect(site.radarHeading).toBeFocused();
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(site.radarKey).toBeVisible({ timeout: 1800 });
    await expect(site.radarKey).toHaveText('How to read this, and 2 stores left off');
    await expect(site.radarNotes).toBeHidden();
    await site.radarKey.press('Enter');
    await expect(site.radarNotes).toBeVisible();
    await expect(site.radarNotes).toContainText('Rings show straight-line distance from L5A 4E6. List distances are by road.');
    await expect(site.radarNotes).toContainText('line back to its true position');
    await expect(site.excludedStores).toBeVisible();
    expect(await site.overflow()).toBe(0);
    await site.radarKey.press('Space');
    await expect(site.radarKey).toBeFocused();
    await expect(site.excludedStores).toBeHidden();
  }
});


// Traces to: L2-020.1, L2-020.2, L2-020.3
test('the store sheet becomes a right drawer with reachable directions from 768 px', async ({ page }) => {
  const site = new Site(page);
  await site.open('/store/nofrills-vitos');
  await expect(site.dossierTitle).toBeFocused();
  for (const width of [360, 767, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await site.waitForDialogPosition();
    const sheet = width < 768;
    expect(await site.dialog.boundingBox()).toMatchObject({
      x: sheet ? 0 : width - 640, width: sheet ? width : 640, y: sheet ? 64 : 0, height: sheet ? 736 : 800,
    });
    await expect(site.closeDialog).toHaveCSS('width', '44px');
    await expect(site.closeDialog).toBeInViewport();
    await site.dialogBody.evaluate(body => body.scrollTop = body.scrollHeight);
    await expect(site.dossierTitle).toBeInViewport();
    await expect(site.appleDirections).toBeInViewport({ ratio: 1 });
    expect(await site.dialogOverflow()).toBe(0);
    await site.dialogBody.click({ position: { x: 4, y: 4 } });
    await expect(site.dialog).toBeVisible();
  }
});


// Traces to: L2-021.1, L2-021.5, L2-035.2
test('regular hours keep the checked holiday note and phone together in a store sheet', async ({ page }) => {
  const site = new Site(page);
  const store = nearby.find(store => store.id === 'metro-iona')!;
  await site.open('/store/' + store.id);
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await site.waitForDialogPosition();
    const hours = site.dossierSection('Regular hours');
    await expect(site.hoursPhone).toHaveText(store.phone, { timeout: 1400 });
    await expect(site.hoursPhone).toHaveAttribute('href', 'tel:' + store.phone.replace(/\D/g, ''));
    await expect(hours).toContainText('As checked on ' + checked(store.verifiedDate) + '. ' + store.holidayNote);
    await expect(hours).toHaveCSS('display', 'grid');
    await expect(site.dossierSection('Address')).toContainText(store.address);
    await site.hoursPhone.focus();
    await expect(site.hoursPhone).toBeInViewport({ ratio: 1 });
    expect(await site.dialogOverflow()).toBe(0);
  }
});


// Traces to: L2-021.1, L2-023.1, L2-023.2
test('travel facts share the address and aisle guidance includes its sources', async ({ page }) => {
  const site = new Site(page);
  const store = nearby.find(store => store.walkNote)!;
  await site.open('/store/' + store.id);
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await site.waitForDialogPosition();
    await expect(site.travelFacts).toHaveCount(4, { timeout: 1400 });
    await expect(site.travelFacts.nth(1)).toContainText(store.walkNote!);
    await expect(site.travelFacts.nth(3)).toContainText(store.transitRoute);
    await expect(site.dossierFact('drive')).toHaveCSS('text-align', 'right');
    await expect(site.dossierSection('In the water aisle')).toContainText(checked(store.verifiedDate));
    expect(await site.aisleSources.evaluateAll(links => links.map(link => link.getAttribute('href'))))
      .toEqual(store.sourceUrls);
    expect(await site.dialogOverflow()).toBe(0);
  }
});


// Traces to: L2-021.2, L2-021.3
test('dossier offer rows keep each price in line with the product and wrap the actions', async ({ page }) => {
  const site = new Site(page);
  await site.open('/store/metro-iona');
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await site.waitForDialogPosition();
    await expect(site.storeOfferRows).toHaveCount(3, { timeout: 1400 });
    await expect(site.storePrices).toHaveCount(3);
    await expect(site.storeActions).toHaveCount(3);
    await expect(site.storeOfferRows.first()).toHaveCSS('display', 'grid');
    await expect(site.storeActions.first()).toHaveCSS('flex-wrap', 'wrap');
    const amounts = await site.storePrices.evaluateAll(prices =>
      prices.map(price => price.getBoundingClientRect().right));
    expect(Math.max(...amounts) - Math.min(...amounts)).toBeLessThan(1);
    expect(await site.dialogOverflow()).toBe(0);
  }
});
