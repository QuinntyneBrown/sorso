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
  expect(check.stdout).toContain('on request: truth-calculator');
  for (const bundle of ['leaderboard', 'one-dollar-buys']) {
    expect(check.stdout).toContain(bundle);
  }
});

for (const width of [360, 1280]) {
  // Traces to: L2-052.3 (JavaScript and CSS), L2-053.2, L2-046.4
  test(`the initial scripts at ${width}px fit before offline preparation`, async ({ page, context }) => {
    const site = new Site(page);
    const scripts = new Set<string>();
    const styles = new Set<string>();
    await page.setViewportSize({ width, height: 800 });
    page.on('request', (request) => {
      const file = new URL(request.url()).pathname;
      if (file.endsWith('.js')) scripts.add(file);
      if (file.endsWith('.css')) styles.add(file);
    });
    await site.open();
    await expect(site.heroPrice).toHaveText('$0.27');
    await expect(site.count).toHaveText('16 offers: 9 ranked, 7 unranked');
    await site.settle();
    const bytes = (files: Set<string>) => [...files].reduce((sum, file) =>
      sum + gzipSync(readFileSync(path.join(__dirname, '../../dist', file))).length, 0);
    expect(bytes(scripts)).toBeLessThanOrEqual(150 * 1024);
    expect(styles.size).toBeGreaterThan(0);
    expect(bytes(styles)).toBeLessThanOrEqual(30 * 1024);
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

// Traces to: L2-052.3 (part), L2-053.2, L2-010.1 (part)
test('calculator code waits for its section and a direct link focuses the form', async ({ page }) => {
  const site = new Site(page);
  const stats = JSON.parse(readFileSync(path.join(__dirname, '../../test-results/build-stats.json'), 'utf8'));
  const chunk = Object.keys(stats.outputs).find((key) =>
    stats.outputs[key].entryPoint === 'src/app/truth-calculator/truth-calculator.ts');
  expect(chunk).toBeTruthy();
  const requests: string[] = [];
  page.on('request', (request) => requests.push(new URL(request.url()).pathname));
  await site.open();
  await site.settle();
  await expect(site.bottles).toHaveCount(8);
  expect(requests).not.toContain('/' + chunk);
  await site.calculate('5.39', '40', '500');
  await expect(site.truePrice).toContainText('$0.27');
  expect(requests).toContain('/' + chunk);
  await page.goto('/#calculator');
  await page.reload();
  await expect(site.stickerPrice).toBeFocused();
});


// Traces to: L2-047.1 (part), L2-047.6 (part), L2-019.3 (part)
test('a late leaderboard keeps the keyboard on an already active radar control', async ({ page }) => {
  const site = new Site(page);
  const stats = JSON.parse(readFileSync(path.join(__dirname, '../../test-results/build-stats.json'), 'utf8'));
  const chunk = Object.keys(stats.outputs).find(key =>
    stats.outputs[key].entryPoint === 'src/app/leaderboard/leaderboard.ts');
  expect(chunk).toBeTruthy();
  let release!: () => void;
  const held = new Promise<void>(resolve => release = resolve);
  await page.route('**/' + chunk, async route => {
    await held;
    await route.continue();
  });
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  try {
    await page.goto('/#radar', { waitUntil: 'domcontentloaded' });
    await expect(site.radarKey).toBeVisible();
    await expect(site.rankedRows).toHaveCount(0);
    await site.radarKey.focus();
    await expect(site.radarKey).toBeFocused();
  } finally {
    release();
  }
  await site.waitForLeaderboard();
  await expect(site.radarKey).toBeFocused({ timeout: 1600 });
  await page.keyboard.press('Enter');
  await expect(site.radarNotes).toBeVisible();
});
