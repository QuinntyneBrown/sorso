import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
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
