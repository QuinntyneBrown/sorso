import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, test } from './guard';

const FIXED = JSON.parse(readFileSync(path.join(__dirname, 'fixtures/catalog.source.json'), 'utf8'));
const ids = (records: { id: string }[]) => records.map((record) => record.id).sort();

// Traces to: L2-031.5
test('serves the fixture catalog whatever price list the build named', async ({ request }) => {
  // No build writes this name, so only the held catalog can answer it.
  const served = await (await request.get('/data/catalog.00000000.json')).json();
  expect(served.metadata.verifiedDate).toBe('2026-12-27');
  expect(served.stores).toHaveLength(8);
  expect(served.offers).toHaveLength(16);
  expect(ids(served.offers)).toEqual(ids(FIXED.offers));
});

// Traces to: L2-037.1 (part: the held catalog's addresses only)
test('answers the address of a fixture offer the build has no page for', async ({ request }) => {
  const held = mkdtempSync(path.join(tmpdir(), 'sorso-held-'));
  writeFileSync(path.join(held, 'catalog.deadbeef.json'), JSON.stringify({ stores: [{ id: 'gone-store' }], offers: [{ id: 'gone-offer' }] }));
  const server = spawn(process.execPath, [path.join(__dirname, '../../tools/build/serve.ts'), '--port', '0', '--catalog', held]);
  try {
    const origin = await new Promise<string>((resolve, reject) => {
      server.stdout.on('data', (chunk) => resolve(/http:\/\/[\d.:]+/.exec(String(chunk))![0]));
      server.on('exit', (code) => reject(new Error(`serve.ts exited ${code}`)));
    });
    for (const route of ['store/gone-store/', 'deal/gone-offer/']) {
      expect((await request.get(`${origin}/${route}`)).status(), route).toBe(200);
    }
    expect((await request.get(`${origin}/deal/never-listed/`)).status()).toBe(404);
  } finally {
    server.kill();
    rmSync(held, { recursive: true, force: true });
  }
});
