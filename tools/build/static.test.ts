import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const dist = path.resolve(import.meta.dirname, '../../dist');
const files = readdirSync(dist, { recursive: true, encoding: 'utf8' });
const index = readFileSync(path.join(dist, 'index.html'), 'utf8');

// Traces to: L2-036.1
test('the static site has a browser entry and no server output', () => {
  const main = index.match(/<script\b[^>]*\bsrc="(main-[\w-]+\.js)"/)?.[1];
  assert.ok(main, 'Missing browser entry in index.html');
  assert.ok(statSync(path.join(dist, main)).size > 0, main);
  const server = /(^|\/)(?:server(?:[.-]|\/|$)|main\.server\.|angular-app-engine-manifest\.|package\.json$)|\.[cm]js$/i;
  assert.deepEqual(files.filter(file => server.test(file)), [], 'Unexpected server output');
});

// Traces to: L2-036.4
test('the catalog and every local image and font resolve in the static tree', () => {
  const assets = new Set<string>();
  for (const [, ref] of index.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (ref !== '/') assets.add(ref);
  }
  const manifest = JSON.parse(readFileSync(path.join(dist, 'site.webmanifest'), 'utf8'));
  for (const icon of manifest.icons) assets.add(icon.src);
  for (const file of files.filter(file => /\.(css|js)$/.test(file))) {
    const source = readFileSync(path.join(dist, file), 'utf8');
    for (const [asset] of source.matchAll(/\b(?:art|brand|media)\/[\w.-]+\.(?:svg|ico|png|webp|jpe?g|avif|woff2?)\b/g)) {
      assets.add(asset);
    }
    if (file.endsWith('.css')) {
      for (const [, ref] of source.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        if (!ref.startsWith('data:')) assets.add(path.join(path.dirname(file), ref));
      }
    }
  }
  // PackChart composes these two paths at runtime.
  for (const theme of ['light', 'dark']) assets.add('art/packs-' + theme + '.svg');
  assert.ok([...assets].some(ref => /^data\/catalog\.[0-9a-f]+\.json$/.test(ref)), 'Missing catalog preload');
  assert.ok([...assets].some(ref => ref.endsWith('.woff2')), 'Missing local fonts');
  for (const ref of assets) {
    const file = path.join(dist, ref);
    const info = statSync(file, { throwIfNoEntry: false });
    assert.ok(info?.isFile() && info.size > 0, 'Missing or empty asset ' + ref);
  }
});

// Traces to: L2-037.1
test('every direct static address in the published catalog has its own page', () => {
  const catalog = files.find(file => /^data\/catalog\.[0-9a-f]+\.json$/.test(file))!;
  const { stores, offers }: Record<'stores' | 'offers', { id: string }[]> =
    JSON.parse(readFileSync(path.join(dist, catalog), 'utf8'));
  const routes = ['guide', 'lista', 'compare', 'chat',
    ...stores.map(store => 'store/' + store.id), ...offers.map(offer => 'deal/' + offer.id)];
  for (const route of routes) {
    assert.equal(readFileSync(path.join(dist, route, 'index.html'), 'utf8'), index, route);
  }
});

// Traces to: L2-037.3
test('the site has no CNAME before a domain is chosen', () => {
  assert.deepEqual(files.filter(file => path.basename(file).toUpperCase() === 'CNAME'), []);
});

// Traces to: L2-036.4, L2-050.2 (part), L2-052.3 (part)
test('the winner reuses one copy of the tilted bottle from the mock', () => {
  const bottle = 'art/bottle-tilted.webp';
  assert.deepEqual(files.filter(name => name.endsWith('bottle-tilted.webp')), [bottle]);
  assert.ok(readFileSync(path.join(dist, bottle)).equals(
    readFileSync(path.join(dist, '../docs/mocks/assets', bottle))));
});
