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

// Traces to: L2-058.1
test('requires standalone components and signal-based view state', () => {
  const view = sample(external + ', standalone: true', 'readonly count = signal(0);');
  view.set('card/card.ts', "import { signal } from '@angular/core';" + view.get('card/card.ts'));
  assert.deepEqual(checkComponents(view), []);
  const invalid = sample(external + ', standalone: false', '@ng.Input() readonly title = ""; protected count = 0;');
  invalid.set('card/card.ts', "import * as ng from '@angular/core';" + invalid.get('card/card.ts') + '\n@ng.NgModule({}) class AppModule {}');
  const errors = checkComponents(invalid).join('\n');
  assert.match(errors, /standalone/);
  assert.match(errors, /NgModule/);
  assert.match(errors, /Input/);
  assert.match(errors, /count.*signal/);
});
