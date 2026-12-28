// The catalog commands, run as a maintainer runs them, on copies of the fixture catalog. `npm run test:tools`.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, describe, test } from 'node:test';
import { check, root } from './check.ts';

const fixtureFile = path.join(root, 'frontend/e2e/fixtures/catalog.source.json');
const fixture = () => JSON.parse(readFileSync(fixtureFile, 'utf8'));
const work = mkdtempSync(path.join(tmpdir(), 'sorso-catalog-'));
after(() => rmSync(work, { recursive: true, force: true }));

let made = 0;
const fresh = () => path.join(work, String(++made));
function write(catalog: unknown): string {
  const file = `${fresh()}.json`;
  writeFileSync(file, JSON.stringify(catalog));
  return file;
}

/** Makes every way out of the machine fail, so a command that reaches for the network cannot succeed. */
const OFFLINE = `data:text/javascript,${encodeURIComponent(`
  import net from 'node:net';
  import dns from 'node:dns';
  const down = () => { throw new Error('network unavailable'); };
  net.Socket.prototype.connect = down;
  dns.lookup = down;
  globalThis.fetch = async () => down();
`)}`;

function run(script: string, ...args: string[]) {
  const done = spawnSync(process.execPath, ['--import', OFFLINE, path.join(root, 'tools/catalog', script), ...args], { encoding: 'utf8' });
  return { status: done.status, out: done.stdout, err: done.stderr };
}

/** Builds into an empty folder and returns the one published file. */
function publish(source: string, out = fresh()) {
  const built = run('build.ts', '--source', source, '--out', out);
  assert.equal(built.status, 0, built.err);
  const names = readdirSync(out).filter((file) => file.endsWith('.json'));
  assert.equal(names.length, 1, `one catalog in ${out}`);
  const bytes = readFileSync(path.join(out, names[0]));
  return { out, name: names[0], bytes, manifest: readFileSync(path.join(out, 'catalog-manifest.ts'), 'utf8') };
}

const reversedKeys = (value: any): any =>
  Array.isArray(value) ? value.map(reversedKeys)
    : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).reverse().map(([key, item]) => [key, reversedKeys(item)]))
      : value;

describe('build', () => {
  // Traces to: L2-034.1
  test('gives identical bytes and the same name when the same source is built twice', () => {
    const first = publish(fixtureFile);
    const second = publish(fixtureFile);
    assert.equal(second.name, first.name);
    assert.ok(second.bytes.equals(first.bytes));
  });

  // Traces to: L2-034.1
  test('gives the same bytes whatever order the records and keys were written in', () => {
    const shuffled = reversedKeys(fixture());
    for (const list of ['stores', 'offers', 'notes']) shuffled[list].reverse();
    assert.ok(publish(write(shuffled)).bytes.equals(publish(fixtureFile).bytes));
  });

  // Traces to: L2-038.1
  test('names the file after its bytes, so changed data replaces the older file under a new name', () => {
    const before = publish(fixtureFile);
    const changed = fixture();
    changed.offers[0].price += 1;
    const next = publish(write(changed), before.out);
    assert.notEqual(next.name, before.name);
    assert.equal(next.name, `catalog.${createHash('sha256').update(next.bytes).digest('hex').slice(0, 8)}.json`);
    assert.ok(next.manifest.includes(`'data/${next.name}'`));
  });

  // Traces to: L2-031.1, L2-031.5, L2-035.2 (part: nothing is added or filled between source and published file)
  test('publishes every fact as written: valid against the schema, 8 stores and 16 offers, nothing filled in', () => {
    const published = JSON.parse(publish(fixtureFile).bytes.toString());
    assert.deepEqual(check(published), []);
    assert.equal(published.stores.length, 8);
    assert.equal(published.offers.length, 16);
    assert.equal(new Set(published.offers.map((offer: any) => offer.id)).size, 16);
    assert.equal(new Set(published.stores.map((store: any) => store.id)).size, 8);
    const byId = (catalog: any) => ({ ...catalog, ...Object.fromEntries(['stores', 'offers', 'notes'].map((list) => [list, catalog[list].toSorted((a: any, b: any) => (a.id < b.id ? -1 : 1))])) });
    assert.deepEqual(byId(published), byId(fixture()));
  });

  // Traces to: L2-034.3
  test('writes nothing from a source that fails a check', () => {
    const bad = fixture();
    bad.offers[0].price = 0;
    const out = fresh();
    const built = run('build.ts', '--source', write(bad), '--out', out);
    assert.equal(built.status, 1);
    assert.ok(built.err.includes(`FAIL ${bad.offers[0].id} price:`), built.err);
    assert.equal(existsSync(out), false);
  });
});

describe('validate', () => {
  // Traces to: L2-034.2, L2-031.1
  test('passes a valid catalog and says what it checked', () => {
    const done = run('validate.ts', '--source', fixtureFile);
    assert.equal(done.status, 0, done.err);
    for (const line of ['schema: ok', 'unique ids and references: ok', 'date windows: ok', 'distance metadata and source URLs: ok']) assert.ok(done.out.includes(line), line);
    assert.match(done.out, /Il Sorso results on \d{4}-\d{2}-\d{2}: ok \([1-9]\d* offers scored\)/);
    assert.ok(done.out.includes('catalog valid: 8 stores, 16 offers'));
  });

  // Traces to: L2-034.4
  test('counts the fixture on 2026-12-31: 6 current, 9 expired, 0 upcoming, 1 stale', () => {
    const done = run('validate.ts', '--source', fixtureFile, '--date', '2026-12-31');
    assert.equal(done.status, 0, done.err);
    assert.match(done.out, /on 2026-12-31: current: 6 \(ends today: \d+\), expired: 9, upcoming: 0, stale: 1/);
  });

  const flyer = (catalog: any) => catalog.offers.find((offer: any) => offer.verification === 'flyer_listing' && offer.basis === 'pack');
  const shelf = (catalog: any) => catalog.offers.find((offer: any) => offer.verification === 'chain_shelf_price');
  const unsized = (catalog: any) => catalog.offers.find((offer: any) => offer.basis === 'unsized');
  const store = (catalog: any) => catalog.stores[0];

  /** One broken rule each: the record it breaks, and the field the report has to name. */
  const RULES: [rule: string, record: (c: any) => any, breakIt: (record: any, catalog: any) => void, field: string][] = [
    ['a missing required field on an offer', flyer, (o) => delete o.productName, 'productName'],
    ['a missing required field on a store', store, (s) => delete s.address, 'address'],
    ['an unknown brand', flyer, (o) => (o.brand = 'acme'), 'brand'],
    ['an unknown store status', store, (s) => (s.status = 'closed'), 'status'],
    ['an unknown verification', flyer, (o) => (o.verification = 'rumour'), 'verification'],
    ['an unknown field', flyer, (o) => (o.discount = 1), 'discount'],
    ['an offer source that is not https', flyer, (o) => (o.sourceUrl = 'http://example.com/flyer'), 'sourceUrl'],
    ['a store source that is not https', store, (s) => (s.sourceUrls = ['ftp://example.com']), 'sourceUrls.0'],
    ['a window that ends before it starts', flyer, (o) => (o.window = { from: '2026-12-31', to: '2026-12-30' }), 'window'],
    ['a date that is not a day', flyer, (o) => (o.window.to = '2026-02-30'), 'window.to'],
    ['a flyer listing with no window', flyer, (o) => (o.window = null), 'window'],
    ['a shelf price with no caveat', shelf, (o) => delete o.caveat, 'caveat'],
    ['an unsized offer with a volume', unsized, (o) => (o.volumeMl = { min: 500, max: 500 }), 'volumeMl'],
    ['a pack with no volume', flyer, (o) => (o.volumeMl = null), 'volumeMl'],
    ['a price of zero', flyer, (o) => (o.price = 0), 'price'],
    ['a driving distance of zero', store, (s) => (s.drivingKm = 0), 'drivingKm'],
    ['a missing drive time', store, (s) => delete s.driveMin, 'driveMin'],
    ['an unknown store', flyer, (o) => (o.storeId = 'nowhere'), 'storeId'],
    ['a repeated offer id', flyer, (o, c) => c.offers.push(structuredClone(o)), 'id'],
    ['a repeated store id', store, (s, c) => c.stores.push(structuredClone(s)), 'id'],
  ];

  for (const [rule, pick, breakIt, field] of RULES) {
    // Traces to: L2-031.2, L2-031.3, L2-031.4, L2-034.3
    test(`fails ${rule}, naming the record and the field`, () => {
      const catalog = fixture();
      const record = pick(catalog);
      const { id } = record;
      breakIt(record, catalog);
      const done = run('validate.ts', '--source', write(catalog));
      assert.equal(done.status, 1, done.out);
      assert.ok(done.err.split('\n').some((line) => line.startsWith(`FAIL ${id} ${field}:`)), done.err);
    });
  }

  // Traces to: L2-034.3
  test('names every failing record, not only the first', () => {
    const catalog = fixture();
    const [first, second] = catalog.offers;
    first.price = -1;
    second.brand = 'acme';
    catalog.stores[0].drivingKm = 0;
    const done = run('validate.ts', '--source', write(catalog));
    assert.equal(done.status, 1);
    for (const id of [first.id, second.id, catalog.stores[0].id]) assert.ok(done.err.includes(`FAIL ${id} `), id);
    assert.ok(done.err.includes('catalog invalid: 3 failing record(s)'), done.err);
  });

  // Traces to: L2-034.3
  test('names a record that is not an object by its place, and still reports the rest', () => {
    const catalog = fixture();
    catalog.offers[0].price = 0;
    catalog.offers.push(null);
    catalog.stores.push(null);
    const done = run('validate.ts', '--source', write(catalog));
    assert.equal(done.status, 1);
    for (const record of ['offers[16]', 'stores[8]', catalog.offers[0].id]) assert.ok(done.err.includes(`FAIL ${record} `), done.err);
  });
});

describe('without a network', () => {
  // Traces to: L2-034.5
  test('the offline guard stops a request', () => {
    const links = run('check-links.ts', '--source', fixtureFile);
    assert.equal(links.status, 0, links.err);
    assert.match(links.out, /^unreachable https:/m);
    assert.doesNotMatch(links.out, /^HTTP /m);
  });

  // Traces to: L2-034.5 (build and validate run behind the same guard in every test above)
  test('the link check claims no price was checked and changes no file', () => {
    const file = write(fixture());
    const before = readFileSync(file);
    const links = run('check-links.ts', '--source', file);
    assert.match(links.out, /Link status only: no price was re-verified\./);
    assert.ok(readFileSync(file).equals(before));
  });
});

// Traces to: L2-009.4
test('catalog rejects nonpositive pack prices and volumes', () => {
  for (const bad of [0, -1]) {
    for (const field of ['price', 'volumeMl']) {
      const catalog = fixture();
      const offer = catalog.offers[0];
      if (field === 'price') offer.price = bad;
      else offer.volumeMl = { min: bad, max: bad };
      const errors = check(catalog).filter(problem => problem.record === offer.id);
      assert.ok(errors.some(problem => problem.field.startsWith(field)), field + ' ' + bad);
    }
  }
});
