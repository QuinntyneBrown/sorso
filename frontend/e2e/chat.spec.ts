import { expect, test } from './guard';
import { BrowserTools } from './pages/browser-tools';
import { Model } from './pages/model';
import { Site } from './pages/site.page';

// Traces to: L2-061.8 (part), L2-035.1 (part)
test('chat quotes stored hours and holiday advice without inferring open status', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('Is Metro open now?');
  await expect(site.answer).toContainText('Mon-Fri 7:00 AM - 10:00 PM (seasonal up to 11 PM)', { timeout: 1800 });
  await expect(site.answer).toContainText('Sat-Sun 8:00 AM - 9:00 PM');
  await expect(site.answer).toContainText('Holiday hours can differ. Call before a special trip.');
  await expect(site.answer).toContainText('Checked Dec 24, 2026');
  await expect(site.answer).not.toContainText(/(is|currently) (open|closed)|\$/i);
  await expect(site.chatStoreSource).toHaveAttribute('href', 'https://www.flyerdeals.ca/specials/water/metro');
  await expect(site.chatStoreSource).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(site.chatStoreSource).toHaveAttribute('target', '_blank');
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/metro-iona');

  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.stores.find((s: { id: string }) => s.id === 'metro-iona').hours = null;
    await route.fulfill({ json });
  });
  await page.reload();
  await site.ask('What are Metro’s hours?');
  await expect(site.answer).toContainText('Hours not published');
  await expect(site.answer).not.toContainText(/AM|PM|\bnull\b/);
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/metro-iona');
});

// Traces to: L2-061.8 (part), L2-035.2 (part)
test('chat preserves the branch address and phone and switches only when asked', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('Where is Metro?');
  await expect(site.answer).toContainText('1585 Mississauga Valley Blvd, Mississauga, ON L5A 3W9', { timeout: 1800 });
  await expect(site.chatStoreSource).toHaveAttribute('href', /water\/metro$/);
  await site.ask('What is their phone number?');
  await expect(site.answer.nth(1)).toContainText('(905) 279-8872');
  await expect(site.answer.nth(1)).toContainText('Checked Dec 24, 2026');
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/metro-iona');
  await site.ask('Phone for Food Basics?');
  await expect(site.answer.nth(2)).toContainText('(905) 275-1848');
  await expect(site.chatStoreSource).toHaveAttribute('href', /water\/food-basics$/);
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/foodbasics-hurontario');
  await expect(site.chatPrices).toHaveCount(0);
});

// Traces to: L2-061.8 (part), L2-035.2 (part)
test('chat gives road distance and a drive estimate for the previous branch', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open('/chat');
  await site.ask('What is the address of Metro?');
  await expect(site.answer).toContainText('Mississauga Valley Blvd');
  await site.ask('How far is it?');
  const reply = site.answer.nth(1);
  await expect(reply).toContainText('3.51 km by road from L5A 4E6', { timeout: 1800 });
  await expect(reply).toContainText('Estimated drive time is 6–9 min');
  await expect(reply).toContainText('Checked Dec 24, 2026');
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/metro-iona');
  await site.ask('How long to drive to No Frills?');
  await expect(site.answer.nth(2)).toContainText('4.17 km by road');
  await expect(site.answer.nth(2)).toContainText('Estimated drive time is 7–10 min');
  await expect(site.chatStoreDetails).toHaveAttribute('href', '/store/nofrills-vitos');
  expect(await site.overflow()).toBeLessThanOrEqual(0);
});

// Traces to: L2-061.8 (part), L2-029.1 (part)
test('chat dates only a matched flyer and explains a shelf without a window', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('When does the Eska flyer end?');
  await expect(site.answer).toContainText('Eska Spring Water at Metro ends Dec 30, 2026', { timeout: 1800 });
  await expect(site.chatPriceSource).toHaveAttribute('href', /73529641/);
  await expect(site.chatPriceSource).toContainText('Checked on Dec 27, 2026');
  await site.ask('When does the Aquafina price expire?');
  await expect(site.answer.nth(1)).toContainText('no published end date');
  await expect(site.answer.nth(1)).toContainText('This store may charge a different price.');
  await expect(site.answer.nth(1)).not.toContainText('Dec 30');
  await expect(site.chatPriceSource).toHaveAttribute('href', /grocerypulse.ca/);
  await expect(site.chatPriceSource).toContainText('Checked on Dec 24, 2026');
  await site.ask('When does the Selection flyer at Metro end?');
  await expect(site.answer.nth(2)).toContainText('ends Jan 6, 2027');
  await expect(site.answer.nth(2)).not.toContainText('Aquafina');
});

// Traces to: L2-061.7 (part), L2-029.1 (part)
test('a budget in chat buys whole packs at the sticker price or asks for clarification', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('How many bottles of Eska can I get for $11.98?');
  await expect(site.answer).toContainText('2 packs', { timeout: 1800 });
  await expect(site.answer).toContainText('48 bottles');
  await expect(site.answer).toContainText('$11.98 total');
  await expect(site.chatPriceSource).toHaveAttribute('href', /73529641/);
  await expect(site.chatPriceSource).toContainText('Dec 27, 2026');
  await site.ask('What about $5.98?');
  await expect(site.answer.nth(1)).toContainText('No whole pack fits');
  await expect(site.answer.nth(1)).not.toContainText('lowest');
  await site.ask('I have $5 or $6 for water');
  await expect(site.answer.nth(2)).toContainText('one budget');
  await page.reload();
  await site.ask('Any sparkling water with a budget of $1.25?');
  await expect(site.answer).toContainText('1 bottle');
  await expect(site.answer).toContainText('$1.25 total');
  await expect(site.answer).not.toContainText('Irresistible');
});

// Traces to: L2-061.4, L2-061.7 (part), L2-035.1 (part)
test('requested bottles use whole packs, including the last partly needed pack', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('How much for 25 bottles of Eska?');
  await expect(site.answer).toContainText('2 packs of Eska Spring Water at Metro', { timeout: 1800 });
  await expect(site.answer).toContainText('48 × 500 mL');
  await expect(site.answer).toContainText('$11.98 total');
  await site.ask('How much for 7 bottles of Irresistible?');
  await expect(site.answer.nth(1)).toContainText('12 × 1 L');
  await expect(site.answer.nth(1)).toContainText('$8.88 total');
  await site.ask('How much for 2 cases of Irresistible?');
  await expect(site.answer.nth(2)).toContainText('12 × 1 L');
  await expect(site.answer.nth(2)).toContainText('$8.88 total');
  await site.ask('How much for 10 bottles of Perrier?');
  await expect(site.answer.nth(3)).toContainText('one bottle count');
  await expect(site.answer.nth(3)).not.toContainText('total');
});

// Traces to: L2-061.6 (part), L2-061.7 (part)
test('chat excludes packs and brands before choosing, comparing or finding no match', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('Cheapest sparkling water, not cans, under $5');
  await expect(site.answer).toContainText('I left out cans.', { timeout: 1800 });
  await expect(site.chatOffers).toContainText('Irresistible');
  await expect(site.chatOffers).not.toContainText('cans');
  await site.ask('Compare the top two');
  await expect(site.answer.nth(1)).toContainText('I left out cans.');
  await expect(site.chatOffers).toHaveCount(2);
  await expect(site.chatOffers.last()).toContainText('1 L bottle');
  await expect(site.chatOffers.last()).not.toContainText('cans');
  await site.ask('At Metro instead');
  await expect(site.answer.nth(2)).toContainText('No whole pack fits');
  await expect(site.answer.nth(2)).toContainText('I left out cans.');
  await expect(site.chatOffers).toHaveCount(0);
  await page.reload();
  await site.ask('Cheapest still water without Selection');
  await expect(site.answer).toContainText('I left out Selection.');
  await expect(site.chatOffers).toContainText('Eska');
  await expect(site.chatOffers).not.toContainText('Selection');
});

// Traces to: L2-061.15, L2-010.1 (part), L2-010.3 (part)
test('chat asks for a missing size and judges a typed pack in the selected unit', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('Is $4 for 24 bottles a good deal?');
  await expect(site.answer).toContainText('How many millilitres', { timeout: 1800 });
  await expect(site.answer).not.toContainText('500 mL');
  await expect(site.chatOffers).toHaveCount(0);
  await site.ask('500 mL');
  await expect(site.answer.nth(1)).toContainText('Your price is $0.33 per L');
  await expect(site.answer.nth(1)).toContainText('$0.71 (21.6%) more');
  await expect(site.chatPriceSource).toHaveAttribute('href', /73528669/);
  await site.ask('Is $5.39 for 40 × 500 mL a good deal?');
  const reply = site.answer.nth(2);
  await expect(reply).toContainText('Your price is $0.27 per L');
  await expect(reply).toContainText('$0.06 (1.8%) less');
  await site.unit('500 mL').press('Enter');
  await expect(reply).toContainText('Your price is $0.13 per 500 mL');
  await site.unit('24-pack').press('Enter');
  await expect(reply).toContainText('Your price is $3.23 per 24 × 500 mL');
  await expect(reply).toContainText('$0.06 (1.8%) less');
});

// Traces to: L2-061.3, L2-035.5 (part), L2-029.1 (part)
test('chat keeps both matching and cheaper shelf prices beside the best flyer', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open('/chat');
  await site.ask("Where's the cheapest still water?");
  await expect(site.shelfAlternatives).toHaveCount(2, { timeout: 1800 });
  await expect(site.chatOffers).toHaveCount(1);
  for (const fact of ['Food Basics & Pharmacy', '$0.27/L', '1.77 km', 'Ends Dec 30', 'Checked on Dec 27, 2026']) {
    await expect(site.chatOffers).toContainText(fact);
  }
  await expect(site.chatPriceSource).toHaveAttribute('href', /73528669/);
  const lower = site.shelfAlternatives.first();
  for (const fact of ["Vito's No Frills may be lower", '$2.98 for 24 × 500 mL', 'confirm in store', 'This store may charge a different price.', 'Checked on Dec 24, 2026']) {
    await expect(lower).toContainText(fact);
  }
  await expect(site.shelfAlternatives.last()).toContainText('Real Canadian Superstore may match it');
  for (const i of [0, 1]) await expect(site.shelfSource(i)).toHaveAttribute('href', /grocerypulse.ca/);
  expect(await site.overflow()).toBeLessThanOrEqual(0);
  await site.ask('Is $4 for 24 × 500 mL a good deal?');
  await expect(site.shelfAlternatives).toHaveCount(4);
  await site.ask('Any sparkling water?');
  await expect(site.answer.nth(2)).not.toContainText('may be lower');
  await expect(site.shelfAlternatives).toHaveCount(4);
});

// Traces to: L2-061.16, L2-035.5 (part)
test('chat explains why a named shelf observation never wins a flyer ranking', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('Why isn’t No Frills first?');
  await expect(site.answer).toContainText('I only rank flyer prices', { timeout: 1800 });
  for (const fact of ["Vito's No Frills", 'chain shelf price', '$0.25 per L', 'confirm in store', 'This store may charge a different price.']) {
    await expect(site.answer).toContainText(fact);
  }
  await expect(site.chatOffers).toHaveCount(0);
  await expect(site.chatPriceSource).toHaveAttribute('href', /grocerypulse.ca/);
  await expect(site.chatPriceSource).toContainText('Checked on Dec 24, 2026');
  await site.unit('24-pack').press('Enter');
  await expect(site.answer).toContainText('$2.98 per 24 × 500 mL');
  await site.ask("Why isn't Metro ranked first?");
  await expect(site.answer.nth(1)).toContainText('no current chain shelf price for Metro');
  await expect(site.answer.nth(1)).not.toContainText('No Frills');
  await expect(site.chatPriceSource).toHaveCount(0);
});

// Traces to: L2-061.1
test('private chat entry offers three examples and limits a labelled question to 500 characters', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await expect(site.heading).toHaveAccessibleName(/^Ask sorso\.?$/);
  await expect(site.chatPrivacy).toContainText('Private on this device');
  await expect(site.questionBox).toHaveAttribute('maxlength', '500', { timeout: 1500 });
  await expect(site.chatExamples).toHaveText([
    'Where’s the cheapest still water?',
    'How much for 3 cases of Eska?',
    'Any sparkling water within 5 km?',
  ]);
  await site.questionBox.fill('a'.repeat(501));
  await expect(site.questionBox).toHaveValue('a'.repeat(500));
});

// Traces to: L2-061.2 (part)
for (const state of ['absent', 'unavailable'] as const) {
  test(`model fallback runs a sourced search when Gemini Nano is ${state}`, async ({ page }) => {
    const site = new Site(page);
    await new Model(page).install(state);
    await site.open('/chat');
    await expect(site.chatPrivacy).toContainText('Basic search · Gemini Nano unavailable', { timeout: 1600 });
    await site.ask('Cheapest Eska water?');
    await expect(site.chatOffers).toContainText('Eska Spring Water');
    await expect(site.chatPriceSource).toContainText('Checked on Dec 27, 2026');
    await expect(site.chatPriceSource).toHaveAttribute('href', /73529641/);
  });
}

// Traces to: L2-061.2 (part)
test('model download starts only on request and exposes real progress', async ({ page }) => {
  const site = new Site(page);
  const model = new Model(page);
  await model.install('downloadable');
  await site.open('/chat');
  await expect(site.downloadModel).toBeVisible();
  expect(await model.started()).toBe(0);
  await site.ask('Cheapest Eska?');
  await expect(site.chatOffers).toContainText('Eska Spring Water');
  expect(await model.started()).toBe(0);
  await site.downloadModel.press('Enter');
  await expect(site.downloadProgress).toHaveAttribute('value', '0');
  expect(await model.started()).toBe(1);
  await model.progress(0.37);
  await expect(site.downloadProgress).toHaveAttribute('value', '37', { timeout: 1600 });
  await model.finish();
  await expect(site.downloadProgress).toHaveCount(0);
  await expect(site.downloadModel).toHaveCount(0);
  await expect(site.chatPrivacy).toHaveText('Private on this device · Gemini Nano');
  await expect(site.questionBox).toBeFocused();
  expect(await model.released()).toBe(1);
});

// Traces to: L2-061.2 (part)
test('stopping a model download ignores late events and keeps basic search usable', async ({ page }) => {
  const site = new Site(page);
  const model = new Model(page);
  await model.install('downloadable');
  await site.open('/chat');
  await site.downloadModel.press('Enter');
  await expect(site.stopDownload).toBeVisible();
  await model.progress(0.12);
  await expect(site.downloadProgress).toHaveAttribute('value', '12');
  await site.stopDownload.press('Enter');
  await expect(site.downloadModel).toBeFocused();
  expect(await model.aborted()).toBe(1);
  await model.progress(0.95);
  await model.finish();
  await expect.poll(() => model.released()).toBe(1);
  await expect(site.downloadProgress).toHaveCount(0);
  await expect(site.chatPrivacy).toContainText('Basic search');
  await site.ask('How much for 3 cases of Eska?');
  await expect(site.answer).toContainText('$17.97 total');
  expect(await model.started()).toBe(1);
});

// Traces to: L2-061.4, L2-061.5
test('the case and sparkling examples calculate actual packs and respect the inclusive road limit', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.chatExamples.nth(1).press('Enter');
  for (const text of ['3 packs', 'Eska Spring Water at Metro', '72 × 500 mL', '$17.97 total']) {
    await expect(site.answer).toContainText(text);
  }
  await expect(site.chatPriceSource).toHaveAttribute('href', /73529641/);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    for (const store of json.stores) {
      if (store.id === 'foodbasics-hurontario') store.drivingKm = 5.01;
      if (store.id === 'metro-iona') store.drivingKm = 5;
    }
    await route.fulfill({ json });
  });
  await page.reload();
  await site.chatExamples.nth(2).press('Enter');
  await expect(site.chatOffers).toHaveCount(1);
  await expect(site.chatOffers).toContainText('Metro', { timeout: 1600 });
  await expect(site.chatOffers).toContainText('Irresistible Sparkling Water');
  await expect(site.chatOffers).toContainText('5.00 km drive from L5A 4E6');
  await expect(site.chatPriceSource).toHaveAttribute('href', /72602028/);
  await expect(site.answer).not.toContainText('Food Basics');
});

// Traces to: L2-061.6
test('chat keeps sparkling and pack filters through comparison, closest and a new radius', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.ask('Any sparkling water within 5 km?');
  await expect(site.chatOffers).toContainText('Irresistible Sparkling Spring Water');
  await site.ask('Cans instead');
  await expect(site.answer.nth(1)).toContainText("Vito's No Frills");
  await expect(site.chatOffers).toContainText('12 × 355 mL cans');
  await site.compareInChat.press('Enter');
  await expect(site.answer.nth(2)).toContainText('cost the same');
  await expect(site.chatOffers).toHaveCount(2);
  for (const [i, road] of ['4.17 km', '4.66 km'].entries()) {
    const offer = site.chatOffers.nth(i);
    await expect(offer).toContainText('Sparkling Water');
    await expect(offer).toContainText('12 × 355 mL cans');
    await expect(offer).toContainText(road);
  }
  await site.ask('Anything closer?');
  await expect(site.answer.nth(3)).toContainText('Metro is the closest match', { timeout: 1600 });
  await expect(site.chatOffers).toContainText('3.51 km');
  await site.ask('Within 4 km instead');
  await expect(site.answer.nth(4)).toContainText('Selection Sparkling Water');
  await expect(site.chatOffers).toContainText('12 × 355 mL cans');
  await expect(site.compareInChat).toHaveCount(0);
});

// Traces to: L2-061.10
test('chat withdraws a recommendation as its flyer expires and explains missing and stale results', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat', '2026-12-30T23:59:30-05:00');
  await site.ask('Cheapest Eska?');
  await expect(site.chatOffers).toContainText('Eska Spring Water');
  await expect(site.chatOffers).toContainText('Ends tonight');
  await page.clock.fastForward(31_000);
  await expect(site.answer).toContainText('This offer has expired.', { timeout: 1700 });
  await expect(site.chatPrices).toHaveCount(0);
  await site.checkInChat.press('Enter');
  await expect(site.answer.nth(1)).toContainText('couldn’t find a current flyer price for Eska');
  await expect(site.chatPrices).toHaveCount(0);
  await page.clock.fastForward(5 * 86_400_000);
  await expect(site.answer.nth(1)).toContainText('These prices need checking.');
  await site.ask('Any sparkling water?');
  await expect(site.answer.nth(2)).toContainText('I can’t recommend a current price');
  await expect(site.chatPrices).toHaveCount(0);
  await expect(site.chatPriceSource).toHaveCount(0);
});

// Traces to: L2-061.11 (part)
test('chat keyboard skips blank questions, adds a line, sends once and starts over', async ({ page }) => {
  const site = new Site(page);
  await site.open('/chat');
  await site.questionBox.fill('    ');
  await expect(site.sendQuestion).toBeDisabled();
  await site.questionBox.press('Enter');
  await expect(site.chatQuestions).toHaveCount(0);
  await site.questionBox.fill('Cheapest');
  await site.questionBox.press('Shift+Enter');
  await expect(site.questionBox).toHaveValue('Cheapest\n');
  await expect(site.answer).toHaveCount(0);
  await site.questionBox.pressSequentially('Eska?');
  await expect(site.sendQuestion).toBeEnabled();
  await site.questionBox.press('Enter');
  await expect(site.answer).toHaveCount(1);
  await expect(site.chatQuestions).toHaveText(['Cheapest Eska?']);
  await expect(site.questionBox).toBeFocused();
  await expect(site.questionBox).toHaveValue('');
  await site.questionBox.fill('Discard this');
  await site.newChat.press('Enter');
  await expect(site.answer).toHaveCount(0, { timeout: 1500 });
  await expect(site.chatQuestions).toHaveCount(0);
  await expect(site.questionBox).toHaveValue('');
  await expect(site.questionBox).toBeFocused();
  await expect(site.chatExamples).toHaveCount(3);
});

// Traces to: L2-061.11 (part)
for (const method of ['Stop', 'Escape'] as const) {
  test(`stopping a chat prompt with ${method} ignores a late reply even during another question`, async ({ page }) => {
    const site = new Site(page);
    const model = new Model(page);
    await model.install('available');
    await site.open('/chat');
    await expect(site.chatPrivacy).toHaveText('Private on this device · Gemini Nano');
    await site.ask('Cheapest Eska?');
    await expect.poll(() => model.pending()).toBe(1);
    await expect(site.stopQuestion).toBeVisible();
    if (method === 'Stop') await site.stopQuestion.press('Enter');
    else await page.keyboard.press('Escape');
    await expect(site.questionBox).toBeFocused();
    await expect(site.questionBox).toHaveValue('Cheapest Eska?');
    expect(await model.stopped(0)).toBe(true);
    expect(await model.released()).toBe(1);
    await site.ask('Cheapest sparkling water?');
    await expect.poll(() => model.pending()).toBe(2);
    await model.reply(0);
    await expect(site.stopQuestion).toBeVisible();
    await model.reply(1);
    await expect(site.chatQuestions).toHaveText(['Cheapest sparkling water?']);
    await expect(site.answer).toHaveCount(1);
    await expect(site.answer).toContainText('Irresistible');
    await expect(site.answer).not.toContainText('Eska');
    expect(await model.released()).toBe(2);
  });
}

// Traces to: L2-061.12
test('a failed model question keeps the wording and retries without duplicating the turn', async ({ page }) => {
  const site = new Site(page);
  const model = new Model(page);
  await model.install('available');
  await site.open('/chat');
  const question = 'How much for 3 cases of Eska?';
  await site.ask(question);
  await expect.poll(() => model.pending()).toBe(1);
  await model.fail(0);
  await expect(site.alert).toContainText('Gemini Nano couldn’t read that');
  await expect(site.questionBox).toHaveValue(question, { timeout: 1600 });
  await expect(site.questionBox).toBeFocused();
  await expect(site.useBasic).toBeVisible();
  await expect(site.answer).toHaveCount(0);
  await site.retryQuestion.press('Enter');
  await expect.poll(() => model.pending()).toBe(2);
  await model.reply(1);
  await expect(site.chatQuestions).toHaveText([question]);
  await expect(site.answer).toHaveCount(1);
  await expect(site.answer).toContainText('$17.97 total');
  await expect(site.chatPriceSource).toHaveAttribute('href', /73529641/);
  await expect(site.alert).toHaveCount(0);
  await expect(site.questionBox).toHaveValue('');
  await expect(site.questionBox).toBeFocused();
  expect(await model.released()).toBe(2);
});

function monitorQuestion(site: Site, marker: string) {
  const { page } = site;
  const seen: string[] = [];
  page.on('request', request => seen.push(request.url(), request.postData() ?? '', JSON.stringify(request.headers())));
  page.on('console', message => seen.push(message.text()));
  page.on('framenavigated', frame => seen.push(frame.url()));
  return async () => {
    const state = await page.context().storageState({ indexedDB: true });
    const browser = await page.evaluate(() => ({
      location: location.href, history: history.state, session: { ...sessionStorage }, local: { ...localStorage },
    }));
    expect(JSON.stringify({ seen, state, browser })).not.toContain(marker);
  };
}

// Traces to: L2-061.13
test('chat treats literal markup as text and never lets a model select a write tool', async ({ page }) => {
  const site = new Site(page);
  const model = new Model(page);
  const tools = new BrowserTools(page);
  await tools.install();
  await model.install('available');
  const marker = 'privateEskaQuestion42';
  const verify = monitorQuestion(site, marker);
  await site.open('/chat');
  const saved = await tools.saved();
  const question = `<b>Cheapest Eska?</b> ${marker}`;
  await site.ask(question);
  await expect.poll(() => model.pending()).toBe(1);
  await model.reply(0, JSON.stringify({
    intent: 'price', brand: 'keep', pack: 'keep', kind: 'keep', label: 'keep', topic: 'none',
    maxKm: 0, bottles: 0, tool: 'save_water_offer',
  }));
  await expect(site.alert).toContainText('Gemini Nano couldn’t read that', { timeout: 1600 });
  expect(await tools.calls()).toEqual([]);
  await verify();
  await site.retryQuestion.press('Enter');
  await expect.poll(() => model.pending()).toBe(2);
  await model.reply(1, 'incomplete JSON');
  await expect(site.useBasic).toBeVisible();
  expect(await tools.calls()).toEqual([]);
  await site.useBasic.press('Enter');
  await expect(site.answer).toContainText('Eska Spring Water');
  await expect(site.chatQuestions).toHaveText([question]);
  await expect(site.questionMarkup).toHaveCount(0);
  expect(await tools.calls()).toEqual(['search_water_offers']);
  expect(await tools.saved()).toBe(saved);
  await verify();
});

// Traces to: L2-061.13 (part)
test('a chat question stays out of requests, storage, navigation and console logs', async ({ page }) => {
  const site = new Site(page);
  await new Model(page).install('absent');
  const marker = 'sorsoPrivateProbe79';
  const verify = monitorQuestion(site, marker);
  await site.open('/chat');
  await site.ask('Cheapest Eska? ' + marker);
  await expect(site.answer).toContainText('Eska Spring Water');
  await expect(site.chatQuestions).toContainText(marker);
  await verify();
  await page.goto('/guide');
  await expect(site.guideLinks).toHaveCount(7);
  await verify();
  await page.goto('/chat');
  await expect(site.chatExamples).toHaveCount(3);
  await expect(site.chatQuestions).toHaveCount(0);
  await expect(site.questionBox).toHaveValue('');
  await verify();
});

// Traces to: L2-005.4 (part), L2-061.8 (part)
test('regional chat replies keep the qualifier for branch facts and price follow-ups', async ({ page }) => {
  const site = new Site(page);
  await site.markRegional('metro-iona');
  await site.open('/chat');
  const questions = [
    'Where is Metro?', 'What is their phone number?', 'What are Metro’s hours?',
    'How far is it?', "Why isn't Metro ranked first?", 'Cheapest Eska?',
  ];
  for (const [index, question] of questions.entries()) {
    await site.ask(question);
    const answer = site.answer.nth(index);
    await expect(answer).toContainText('Metro', { timeout: 1800 });
    await expect(answer).toContainText('Outside Mississauga', { timeout: 1300 });
  }
  await expect(site.answer.last()).toContainText('Eska Spring Water');
});
