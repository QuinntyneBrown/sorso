import { expect, test } from './guard';
import { Site } from './pages/site.page';

const topics = ['Spring water', 'Purified water', 'Sparkling water', 'Store brands', 'Read the pack size', 'Once it is home', 'How we check'];
const ids = ['spring', 'purified', 'sparkling', 'store-brands', 'sizes', 'home', 'check'];

// Traces to: L2-028.1 (part)
test('the desktop guide lists seven unique topics in reading order', async ({ page }) => {
  const site = new Site(page);
  await site.open('/guide');
  await expect(site.guideLinks).toHaveText(topics, { timeout: 1600 });
  await expect(site.guideHeadings).toHaveText(topics, { useInnerText: true });
  expect(await site.guideTopicIds()).toEqual(ids);
  for (const [index, id] of ids.entries()) {
    await expect(site.guideLinks.nth(index)).toHaveAttribute('href', `guide#${id}`);
  }
});

// Traces to: L2-028.1
test('phone guide topics fold independently by keyboard until 768px', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open('/guide');
  await expect(site.topicButtons).toHaveText(topics, { timeout: 1800 });
  await expect(site.guideLinks).toHaveCount(0);
  for (const [i, id] of ids.entries()) {
    await expect(site.topicButtons.nth(i)).toHaveAttribute('aria-controls', id + '-body');
    await expect(site.topicButtons.nth(i)).toHaveAttribute('aria-expanded', String(i === 0));
    await expect(site.guideBody(id)).toBeVisible({ visible: i === 0 });
  }
  await site.topicButtons.first().press('Enter');
  await expect(site.guideBody('spring')).toBeHidden();
  await expect(site.topicButtons.first()).toHaveAttribute('aria-expanded', 'false');
  await page.setViewportSize({ width: 767, height: 800 });
  await site.topicButtons.nth(4).press('Space');
  await expect(site.topicButtons.nth(4)).toBeFocused();
  await expect(site.topicButtons.nth(4)).toHaveAttribute('aria-expanded', 'true');
  await site.topicButtons.last().press('Enter');
  await expect(site.guideBody('sizes')).toBeVisible();
  await expect(site.guideBody('check')).toBeVisible();
  await page.setViewportSize({ width: 768, height: 800 });
  await expect(site.guideLinks).toHaveText(topics);
  await expect(site.topicButtons).toHaveCount(0);
  for (const id of ids) await expect(site.guideBody(id)).toBeVisible();
});

// Traces to: L2-028.2
test('a linked guide topic opens and takes focus at both widths', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  await site.open('/guide#sizes');
  const sizes = site.topicButtons.nth(4);
  await expect(sizes).toHaveAttribute('aria-expanded', 'true', { timeout: 1800 });
  await expect(sizes).toBeFocused();
  await expect(sizes).toBeInViewport({ ratio: 1 });
  await expect(site.guideBody('sizes')).toBeVisible();
  await expect(site.guideBody('spring')).toBeHidden();
  await page.goto('/guide#verify');
  await expect(site.topicButtons.last()).toBeFocused();
  await expect(site.guideBody('check')).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 800 });
  await site.guideLinks.nth(5).press('Enter');
  await expect(page).toHaveURL(/\/guide#home$/);
  await expect(site.guideHeadings.nth(5)).toBeFocused();
  await expect(site.guideHeadings.nth(5)).toBeInViewport({ ratio: 1 });
  await page.setViewportSize({ width: 360, height: 800 });
  await expect(site.guideBody('home')).toBeVisible();
});

// Traces to: L2-028.4, L2-035.2 (part), L2-035.3 (part)
test('guide availability uses only the checks for the current offers in each topic', async ({ page }) => {
  const site = new Site(page);
  await site.open('/guide');
  const spring = site.guideAvailability('spring');
  await expect(spring).toContainText('Checked Dec 23, 2026 to Dec 27, 2026. 6 offers listed.', { timeout: 1800 });
  await expect(spring).toContainText('Selection Spring Water at Food Basics & Pharmacy');
  await expect(site.guideAvailability('purified')).toHaveText('Checked Dec 24, 2026. 1 offer listed. No comparable flyer price.');
  await expect(site.guideAvailability('store-brands')).toContainText('Checked Dec 27, 2026. 7 offers listed.');
  await expect(site.topicSource('store-brands')).toHaveAttribute('href', /selection-spring-water-offer-73528669/);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.offers = json.offers.filter((o: { label: string }) => o.label !== 'store');
    await route.fulfill({ json });
  });
  await page.reload();
  await expect(site.guideAvailability('store-brands')).toHaveText('No current offer listed.');
  await expect(site.guideBody('store-brands')).not.toContainText(/Selection|Irresistible|PC Blue Menu/);
  await expect(site.topicSource('store-brands')).toHaveCount(0);
  await expect(spring).toContainText('5 offers listed.');
  await expect(spring).toContainText('Eska');
});

// Traces to: L2-028.7, L2-029.1 (part), L2-029.4 (part)
test('the guide pack chart chooses the cheapest current flyer with dated proof for each pack', async ({ page }) => {
  const site = new Site(page);
  await page.route('**/data/catalog.*.json', async route => {
    const json = await (await route.fetch()).json();
    json.offers.reverse();
    await route.fulfill({ json });
  });
  await site.open('/guide');
  await expect(site.guidePacks).toHaveCount(3);
  for (const [i, name, pack, store, price, source] of [
    [0, 'Small bottles', '24 × 500 mL', 'Food Basics & Pharmacy', '$0.27', '73528669'],
    [1, '1 L bottles', '6 × 1 L', 'Food Basics & Pharmacy', '$0.74', '73528651'],
    [2, 'Cans', '12 × 355 mL cans', "Vito's No Frills", '$1.35', '73622888'],
  ] as const) {
    const row = site.guidePacks.nth(i);
    await expect(row).toContainText(pack, { timeout: 1700 });
    for (const fact of [name, store, price, 'per L', 'ends Dec 30', 'Checked Dec 27, 2026']) {
      await expect(row).toContainText(fact);
    }
    await expect(site.packSource(i)).toHaveAttribute('href', new RegExp(source + '/$'));
    await expect(site.packSource(i)).toHaveAttribute('target', '_blank');
    await expect(site.packSource(i)).toHaveAttribute('rel', 'noopener noreferrer');
  }
  await page.clock.fastForward(4 * 86_400_000);
  await expect(site.guidePacks.first()).toContainText('No current price');
  await expect(site.packSource(0)).toHaveCount(0);
  await expect(site.guidePacks.nth(1)).toContainText('Metro');
  await expect(site.packSource(1)).toHaveAttribute('href', /72602028/);
});

// Traces to: L2-028.3, L2-029.4 (part)
test('named guide sources sit in the paragraph with each water or storage claim', async ({ page }) => {
  const site = new Site(page);
  await site.open('/guide');
  const canada = 'https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/information-product/frequently-asked-questions-about-bottled-water.html';
  const peel = 'https://www.peelregion.ca/water/drinking-water/water-quality/water-quality-reports';
  for (const [id, words, href] of [
    ['spring', 'generally contains more dissolved salts', canada],
    ['purified', 'must describe any treatment', canada],
    ['home', 'Refrigerate any water left', canada],
    ['home', 'after one year', canada],
    ['home', 'South Peel drinking water report', peel],
  ] as const) {
    const link = site.guideCitation(id, words);
    await expect(link).toHaveAttribute('href', href, { timeout: 1800 });
    await expect(link).toHaveAccessibleName(href === peel ? /Region of Peel/ : /Health Canada/);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
  await expect(site.guideBody('home')).not.toContainText('cheapest');
});

// Traces to: L2-028.2 (part), L2-028.6
test('guide text and linked topics survive a failed catalog until Retry restores the examples', async ({ page, guard }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 360, height: 800 });
  const path = '**/data/catalog.*.json';
  guard.allow(/^console error: Failed to load resource: .*status of 503 .*\/data\/catalog\.[\w-]+\.json\)$/);
  guard.allow(/^console warning: sorso: the price catalog did not load \(HTTP 503\) /);
  await page.route(path, route => route.fulfill({ status: 503 }));
  await site.open('/guide#home');
  await expect(site.guideRetry).toBeVisible();
  await expect(site.topicButtons.nth(5)).toBeFocused();
  await expect(site.guideBody('home')).toContainText('South Peel');
  await expect(site.guidePacks).toHaveCount(0);
  await expect(site.guideAvailability('spring')).toHaveCount(0);
  await site.topicButtons.first().press('Enter');
  await expect(site.guideBody('spring')).toContainText('underground sources');
  await page.unroute(path);
  await site.guideRetry.press('Enter');
  await expect(site.guidePacks).toHaveCount(3);
  await expect(site.guideRetry).toHaveCount(0);
  await expect(site.guideBody('home')).toBeVisible();
  await expect(site.guideAvailability('spring')).toContainText('6 offers listed.');
  await expect(site.heading).toBeFocused();
});
