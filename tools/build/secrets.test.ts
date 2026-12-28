import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';

// Traces to: L2-054.2
test('secret scans include tracked, new and ignored build files without logging their values', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'sorso-scan-'));
  try {
    const scanner = path.join(root, 'tools/build/secrets.ts');
    mkdirSync(path.dirname(scanner), { recursive: true });
    copyFileSync(path.join(import.meta.dirname, 'secrets.ts'), scanner);
    execFileSync('git', ['init', '--quiet'], { cwd: root });
    writeFileSync(path.join(root, '.gitignore'), '/dist/\n');
    mkdirSync(path.join(root, 'dist/data'), { recursive: true });
    const files = ['tracked.txt', 'new.txt', 'dist/data/fixture.json'];
    // A header alone is enough to test detection. No credential or key material is used.
    const marker = ['-----BEGIN', 'PRIVATE', 'KEY-----'].join(' ');
    for (const name of files) writeFileSync(path.join(root, name), marker);
    execFileSync('git', ['add', 'tracked.txt'], { cwd: root });
    const scan = spawnSync(process.execPath, [scanner], { cwd: root, encoding: 'utf8' });
    assert.equal(scan.status, 1);
    assert.deepEqual(scan.stderr.trim().split('\n').sort(), files.map(file => file + ': private key').sort());
    assert.equal(scan.stdout, '');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
