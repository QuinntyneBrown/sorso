import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '../..');
const app = globSync('frontend/src/**/*.{css,scss,html}', { cwd: root });
const read = (file: string) => readFileSync(path.join(root, file), 'utf8');

// Traces to: L2-050.2 (part)
test('required CSS variables have declarations or template bindings', () => {
  const styles = [...app, 'docs/design-system/tokens/tokens.css'].map(read).join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '');
  const declared = new Set([...styles.matchAll(/(--[\w-]+)\s*:|\[style\.(--[\w-]+)\]/g)]
    .map(match => match[1] ?? match[2]));
  // A var() with its own fallback is safe without a declaration.
  const required = new Set([...styles.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map(match => match[1]));
  assert.deepEqual([...required].filter(name => !declared.has(name)), []);
});
