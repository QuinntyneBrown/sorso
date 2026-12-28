import { expect, test } from './guard';
import { Site } from './pages/site.page';

const topics = ['Spring water', 'Purified water', 'Sparkling water', 'Store brands', 'Read the pack size', 'Once it is home', 'How we check'];
const ids = ['spring', 'purified', 'sparkling', 'store-brands', 'sizes', 'home', 'check'];

// Traces to: L2-028.1 (part)
test('the desktop guide lists seven unique topics in reading order', async ({ page }) => {
  const site = new Site(page);
  await site.open('/guide');
  await expect(site.guideLinks).toHaveText(topics, { timeout: 1600 });
  await expect(site.guideHeadings).toHaveText(topics);
  expect(await site.guideTopicIds()).toEqual(ids);
  for (const [index, id] of ids.entries()) {
    await expect(site.guideLinks.nth(index)).toHaveAttribute('href', `guide#${id}`);
  }
});
