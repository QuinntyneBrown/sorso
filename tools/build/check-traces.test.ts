import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { criteria } from './check-traces.ts';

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
