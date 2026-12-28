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
