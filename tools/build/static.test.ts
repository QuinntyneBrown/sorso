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
