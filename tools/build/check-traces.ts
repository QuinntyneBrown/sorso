import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(import.meta.dirname, '../..');

/** Read the numbered criteria under each L2 requirement, excluding tables and examples. */
export function criteria(markdown: string): Map<string, string> {
  const inventory = new Map<string, string>();
  const requirements = new Set<string>();
  const sections = markdown.split(/^## /m).slice(1);
  for (const section of sections) {
    const id = section.match(/^(L2-\d{3}):/)?.[1];
    if (!id) continue;
    if (requirements.has(id)) throw new Error('duplicate ' + id);
    requirements.add(id);
    const body = section.split(/^\*\*Acceptance Criteria:\*\*\s*$/m);
    if (body.length > 2) throw new Error('duplicate criteria heading for ' + id);
    const lines = (body[1] ?? '').split(/^### /m)[0];
    let next = 1;
    for (const [, number, description] of lines.matchAll(/^(\d+)\. +(.+)$/gm)) {
      const key = id + '.' + number;
      if (inventory.has(key)) throw new Error('duplicate ' + key);
      if (number !== String(next)) throw new Error('missing ' + id + '.' + next + ' before ' + key);
      inventory.set(key, description.trim());
      next++;
    }
    if (next === 1) throw new Error(id + ' has no criteria');
  }
  if (!inventory.size) throw new Error('No acceptance criteria found');
  return inventory;
}

export interface Trace { id: string; file: string; line: number; partial: boolean }

export function traces(file: string, text: string, inventory: ReadonlyMap<string, string>): Trace[] {
  const result: Trace[] = [];
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const tables = new Map<string, string[]>();
  const comments = (node: ts.Node): string[] =>
    (ts.getLeadingCommentRanges(text, node.getFullStart()) ?? [])
      .map(range => text.slice(range.pos, range.end))
      .filter(line => line.startsWith('// Traces to:'));

  function record(node: ts.ExpressionStatement, annotations: string[]) {
    const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
    for (const comment of annotations) {
      const refs = comment.matchAll(/(L2-\d{3}\.\d+)(\s*\(part\b[^)]*\))?/g);
      let count = 0;
      for (const [, id, partial] of refs) {
        if (!inventory.has(id)) throw new Error(file + ':' + line + ' unknown criterion ' + id);
        result.push({ file, line, id, partial: !!partial });
        count++;
      }
      if (!count) throw new Error(file + ':' + line + ' missing criterion number in ' + comment);
    }
  }

  // A group annotation covers its test declarations. A table only counts where a loop runs its cases.
  function visit(node: ts.Node, inherited: string[]) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) &&
        node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      tables.set(node.name.text, node.initializer.elements.flatMap(comments));
    }
    if (ts.isForOfStatement(node)) {
      const rows = tables.get(node.expression.getText()) ?? [];
      visit(node.statement, [...inherited, ...comments(node), ...rows]);
      return;
    }
    if (ts.isExpressionStatement(node) && ts.isCallExpression(node.expression)) {
      const call = node.expression;
      const target = call.expression;
      const name = ts.isCallExpression(target) ? target.expression.getText() : target.getText();
      if (/^(?:test|it)(?:\.each)?$/.test(name) && call.arguments.length >= 2) {
        record(node, [...inherited, ...comments(node)]);
        return;
      }
      if (name === 'describe' || name === 'test.describe') {
        ts.forEachChild(node, child => visit(child, [...inherited, ...comments(node)]));
      }
      return;
    }
    ts.forEachChild(node, child => visit(child, inherited));
  }
  visit(source, []);
  return result;
}

export function projectTraces(inventory: ReadonlyMap<string, string>): Trace[] {
  const patterns = ['frontend/src/**/*.spec.ts', 'frontend/e2e/**/*.spec.ts', 'tools/{catalog,build}/*.test.ts'];
  return globSync(patterns, { cwd: root }).sort().flatMap(file =>
    traces(file.split(path.sep).join('/'), readFileSync(path.join(root, file), 'utf8'), inventory));
}

interface ManualCheck { id: string; status: 'pending' | 'passed'; reason: string; evidence?: string }

export function manualChecks(records: unknown, inventory: ReadonlyMap<string, string>): ManualCheck[] {
  if (!Array.isArray(records)) throw new Error('Expected a manual checklist');
  const seen = new Set<string>();
  const filled = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
  return records.map(record => {
    const { id, status, reason, evidence } = record ?? {};
    if (!inventory.has(id)) throw new Error('unknown manual criterion ' + id);
    if (seen.has(id)) throw new Error('duplicate manual check ' + id);
    seen.add(id);
    if (!filled(reason)) throw new Error(id + ' needs a manual reason');
    if (status !== 'pending' && status !== 'passed') throw new Error(id + ' invalid manual status');
    if (status === 'passed' && !filled(evidence)) throw new Error(id + ' needs evidence');
    return { id, status, reason, evidence };
  });
}

export function projectChecks(inventory: ReadonlyMap<string, string>): ManualCheck[] {
  return manualChecks(JSON.parse(readFileSync(path.join(root, 'docs/specs/manual-checks.json'), 'utf8')), inventory);
}

export function coverage(inventory: ReadonlyMap<string, string>, tests: Trace[], manual: ManualCheck[]) {
  const full = new Set(tests.filter(test => !test.partial).map(test => test.id));
  const partial = new Set(tests.filter(test => test.partial).map(test => test.id));
  const records = new Map(manual.map(check => [check.id, check]));
  const gaps: string[] = [];
  const pending: string[] = [];
  const lines: string[] = [];
  for (const [id, description] of inventory) {
    const record = records.get(id);
    if (record?.status === 'pending') pending.push(id);
    if (full.has(id) || record?.status === 'passed') continue;
    if (!record) gaps.push(id);
    const status = record ? 'manual pending' : partial.has(id) ? 'partial' : 'missing';
    lines.push(id + ' [' + status + '] ' + description);
  }
  const summary = inventory.size + ' criteria, ' + gaps.length + ' missing or partial, ' + pending.length + ' manual pending';
  return { gaps, pending, report: [summary, ...lines].join('\n') };
}

if (import.meta.main) {
  const inventory = criteria(readFileSync(path.join(root, 'docs/specs/L2.md'), 'utf8'));
  const result = coverage(inventory, projectTraces(inventory), projectChecks(inventory));
  console.log(result.report);
}
