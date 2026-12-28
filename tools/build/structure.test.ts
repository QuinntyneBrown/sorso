import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { checkComponents } from './structure.ts';

const root = path.resolve(import.meta.dirname, '../../frontend/src');
const files = new Map(globSync('**/*.{ts,html,scss}', { cwd: root })
  .filter(file => !file.endsWith('.spec.ts'))
  .map(file => [file, readFileSync(path.join(root, file), 'utf8')] as const));

const sample = (metadata: string, members = '') => new Map([
  ['card/card.ts', `import { Component as View } from '@angular/core';
    @View({ ${metadata} }) class Card { ${members} }`],
  ['card/card.html', '<p>Card</p>'],
  ['card/card.scss', ''],
]);
const external = "templateUrl: './card.html', styleUrl: './card.scss'";

// Traces to: L2-058.1 (part)
test('checks the files of every Angular component in the app', () => {
  assert.deepEqual(checkComponents(files), []);
});

// Traces to: L2-058.1 (part)
test('rejects inline, absent and shared component files including aliased decorators', () => {
  assert.deepEqual(checkComponents(sample(external)), []);
  const inline = checkComponents(sample("template: '<p></p>', styles: ['p {}']"));
  assert.ok(inline.some(problem => problem.includes('inline template')));
  assert.ok(inline.some(problem => problem.includes('inline styles')));
  const missing = sample(external);
  missing.delete('card/card.scss');
  assert.match(checkComponents(missing).join(), /card\/card\.scss/);
  const shared = sample(external);
  shared.set('card/other.ts', shared.get('card/card.ts')!);
  assert.match(checkComponents(shared).join(), /shares a folder/);
  const outside = sample(external.replace('./card.html', '../shared.html'));
  outside.set('shared.html', '');
  assert.match(checkComponents(outside).join(), /same folder/);
});
