import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import ts from 'typescript';
import config from '../../frontend/playwright.config.ts';

const directory = path.resolve(import.meta.dirname, '../../frontend/e2e');
const suites = globSync('**/*.spec.ts', { cwd: directory }).sort().map(file =>
  ts.createSourceFile(file, readFileSync(path.join(directory, file), 'utf8'), ts.ScriptTarget.Latest, true));

function guarded(source: ts.SourceFile) {
  return source.statements.some(statement => {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)
        || statement.importClause?.isTypeOnly) return false;
    const imported = statement.importClause?.namedBindings;
    const from = path.resolve(directory, path.dirname(source.fileName), statement.moduleSpecifier.text);
    return from === path.join(directory, 'guard') && imported && ts.isNamedImports(imported)
      && imported.elements.some(item => !item.isTypeOnly && item.name.text === 'test'
        && (item.propertyName ?? item.name).text === 'test');
  });
}

// Traces to: L2-036.2, L2-036.3 (part)
test('all browser journeys use the static server and its same-origin request guard', () => {
  const server = config.webServer;
  assert.ok(server && !Array.isArray(server));
  assert.equal(server.reuseExistingServer, false);
  assert.match(server.command, /node \.\.\/tools\/build\/serve\.ts --port \d+ --catalog \S+$/);
  assert.equal(config.use?.baseURL, 'http://127.0.0.1:' + server.port);
  assert.equal(config.testDir, './e2e');
  assert.ok(suites.length);
  assert.deepEqual(suites.filter(source => !guarded(source)).map(source => source.fileName), []);
  const unguarded = ts.createSourceFile('unguarded.spec.ts', "import { test } from '@playwright/test';", ts.ScriptTarget.Latest);
  assert.equal(guarded(unguarded), false);
});
