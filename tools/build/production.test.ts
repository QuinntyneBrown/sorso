import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '../..');
const read = (file: string) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));

// Traces to: L2-054.3 (part)
test('production dependencies match the workspace manifests and locked installation', () => {
  const { packages } = read('package-lock.json');
  for (const workspace of ['', ...read('package.json').workspaces]) {
    const { dependencies = {} } = read(path.join(workspace, 'package.json'));
    assert.deepEqual(packages[workspace].dependencies ?? {}, dependencies, workspace || 'root');
    for (const name of Object.keys(dependencies)) {
      const entry = packages[path.posix.join(workspace, 'node_modules', name)] ?? packages['node_modules/' + name];
      assert.ok(entry && !entry.dev, 'Missing production dependency ' + name);
    }
  }
  for (const [file, entry] of Object.entries(packages) as [string, {
    dev?: boolean; link?: boolean; version: string; integrity: string;
  }][]) {
    if (!file.includes('node_modules/') || entry.dev || entry.link) continue;
    assert.match(entry.version ?? '', /^\d+\.\d+\.\d+(?:[-+].+)?$/, 'Unlocked version for ' + file);
    assert.ok(entry.integrity, 'Missing integrity for ' + file);
    assert.equal(read(file + '/package.json').version, entry.version, file);
  }
});

// Traces to: L2-054.3
test('npm test stops on high or critical production findings', () => {
  const { scripts } = read('package.json');
  assert.equal(scripts['test:audit'], 'npm audit --omit=dev --audit-level=high');
  assert.ok(scripts.test.split(' && ').includes('npm run test:audit'));
});
