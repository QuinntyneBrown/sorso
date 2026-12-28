import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { coverage, criteria, manualChecks, projectChecks, projectTraces, traces } from './check-traces.ts';

const spec = readFileSync(new URL('../../docs/specs/L2.md', import.meta.url), 'utf8');
const sample = `## L2-001: Sample
1. An example
**Acceptance Criteria:**
1. First behaviour
| 1. | example |
2. Second behaviour
## Traceability
1. Unrelated note`;

// Traces to: L2-058.2 (part)
test('reads only numbered acceptance criteria and reports numbering mistakes', () => {
  assert.deepEqual([...criteria(sample)], [['L2-001.1', 'First behaviour'], ['L2-001.2', 'Second behaviour']]);
  assert.throws(() => criteria(sample.replace('2. Second', '1. Second')), /duplicate L2-001\.1/);
  assert.throws(() => criteria(sample.replace('2. Second', '3. Second')), /missing L2-001\.2/);
  assert.throws(() => criteria(sample.replace('Acceptance Criteria', 'Examples')), /L2-001.*no criteria/);
  assert.throws(() => criteria(sample + '\n' + sample), /duplicate L2-001/);
});

// Traces to: L2-058.2 (part)
test('the L2 inventory agrees with the design index', () => {
  const inventory = criteria(spec);
  const designs = readFileSync(new URL('../../docs/detailed-designs/README.md', import.meta.url), 'utf8');
  const requirements = new Set([...inventory.keys()].map(id => id.split('.')[0]));
  assert.ok(designs.includes('all ' + requirements.size + ' L2 requirements'));
  assert.ok(designs.includes(inventory.size + ' acceptance criteria'));
});

// Traces to: L2-058.2 (part)
test('resolves only runnable test declarations and their enclosing tables and suites', () => {
  const declarations = [
    "// Traces to: L2-001.1, L2-001.2 (part)",
    "test('direct', () => {});",
    "// Traces to: L2-001.1 (part)",
    "describe('suite', () => { it.each([[1]])('example', n => {}); });",
    "// Traces to: L2-001.2",
    "for (const n of [1, 2]) { test('loop', () => {}); }",
    "const cases = [",
    "  // Traces to: L2-001.2 (part: one example)",
    "  ['case', 1],",
    "];",
    "for (const item of cases) { test('table', () => {}); }",
    "// Traces to: L2-001.2",
    "test.skip('skipped', () => {});",
    "// Traces to: L2-001.2",
    "const unused = 'test()';",
  ].join('\n');
  const inventory = criteria(sample);
  const result = traces('sample.spec.ts', declarations, inventory);
  assert.deepEqual(result.map(({ id, partial, line }) => [id, partial, line]), [
    ['L2-001.1', false, 2], ['L2-001.2', true, 2], ['L2-001.1', true, 4],
    ['L2-001.2', false, 6], ['L2-001.2', true, 11],
  ]);
  assert.throws(() => traces('sample.spec.ts', declarations.replace('L2-001.1', 'L2-001.3'), inventory),
    /sample\.spec\.ts:2.*L2-001\.3/);
});

// Traces to: L2-058.2 (part)
test('every criterion named by a live test exists in the L2 inventory', () => {
  const mapped = projectTraces(criteria(spec));
  for (const path of ['frontend/src/', 'frontend/e2e/', 'tools/build/', 'tools/catalog/']) {
    assert.ok(mapped.some(trace => trace.file.startsWith(path)), 'missing traces in ' + path);
  }
});

// Traces to: L2-058.2 (part)
test('a manual check needs a valid criterion, a reason and evidence before it can pass', () => {
  const pending = { id: 'L2-001.1', status: 'pending', reason: 'Requires a recorded site inspection.' };
  const inventory = criteria(sample);
  const read = (record: object) => manualChecks([record], inventory);
  assert.equal(read(pending)[0].status, 'pending');
  assert.throws(() => read({ ...pending, reason: '  ' }), /L2-001.1.*reason/);
  assert.throws(() => read({ ...pending, id: 'L2-001.8' }), /unknown.*L2-001.8/);
  assert.throws(() => read({ ...pending, status: 'passed' }), /L2-001.1.*evidence/);
  assert.throws(() => read({ ...pending, status: 'done' }), /L2-001.1.*status/);
  assert.throws(() => manualChecks([pending, pending], inventory), /duplicate.*L2-001.1/);
  const passed = { ...pending, status: 'passed', evidence: 'Measured on site and recorded in the inspection log.' };
  assert.equal(read(passed)[0].status, 'passed');
});

// Traces to: L2-058.2 (part)
test('the manual register names both explicit manual requirements', () => {
  const records = projectChecks(criteria(spec));
  for (const id of ['L2-050.1', 'L2-053.3']) assert.ok(records.some(record => record.id === id), id);
});

// Traces to: L2-058.2 (part)
test('reports missing and partial criteria in requirement order with pending checks separate', () => {
  const inventory = criteria(sample);
  const a = { file: 'card.spec.ts', line: 7, id: 'L2-001.1', partial: true };
  const b = { ...a, id: 'L2-001.2', partial: false };
  const pending = manualChecks([{ id: a.id, status: 'pending', reason: 'Requires a recording.' }], inventory);
  const first = coverage(inventory, [a], []);
  assert.deepEqual(first.gaps, [a.id, b.id]);
  assert.match(first.report, /L2-001\.1 \[partial\] First behaviour\nL2-001\.2 \[missing\] Second behaviour/);
  assert.deepEqual(coverage(inventory, [b, a], []), coverage(inventory, [a, b], []));
  assert.deepEqual(coverage(inventory, [a, b], pending).pending, [a.id]);
  assert.deepEqual(coverage(inventory, [b, { ...a, partial: false }], []).gaps, []);
});
