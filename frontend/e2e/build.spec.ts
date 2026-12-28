import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { Site } from './pages/site.page';
import { expect, test } from './guard';

// Traces to: L2-052.3 (part), L2-052.4
test('the home budget counts immediate deferred scripts and names an exceeded limit', async ({}, info) => {
  const limits = info.outputPath('limits.json');
  writeFileSync(limits, JSON.stringify({ JavaScript: 0 }));
  const check = spawnSync(process.execPath, [path.join(__dirname, '../../tools/build/budgets.ts'), '--budgets', limits], {
    encoding: 'utf8',
  });
  expect(check.status).toBe(1);
  expect(check.stderr).toContain('JavaScript budget exceeded');
  for (const bundle of ['leaderboard', 'one-dollar-buys', 'truth-calculator']) {
    expect(check.stdout).toContain(bundle);
  }
});

for (const width of [360, 1280]) {
  // Traces to: L2-052.3 (JavaScript), L2-053.2, L2-046.4
  test(`the initial scripts at ${width}px fit before offline preparation`, async ({ page, context }) => {
    const site = new Site(page);
    const scripts = new Set<string>();
    await page.setViewportSize({ width, height: 800 });
    page.on('request', (request) => {
      const file = new URL(request.url()).pathname;
      if (file.endsWith('.js')) scripts.add(file);
    });
    await site.open();
    await expect(site.heroPrice).toHaveText('$0.27');
    await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
    await site.settle();
    const bytes = [...scripts].reduce((sum, file) =>
      sum + gzipSync(readFileSync(path.join(__dirname, '../../dist', file))).length, 0);
    expect(bytes).toBeLessThanOrEqual(150 * 1024);
    await expect(site.documentRoot).not.toHaveAttribute('data-offline-ready');
    await page.keyboard.press('Tab');
    await expect(site.documentRoot).toHaveAttribute('data-offline-ready', '');
    await context.setOffline(true);
    try {
      await expect(site.offlineNotice).toBeVisible();
      await site.unit('24-pack').click();
      await expect(site.heroPrice).toHaveText('$3.29');
    } finally {
      await context.setOffline(false);
    }
  });
}
