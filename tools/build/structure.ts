import path from 'node:path';
import ts from 'typescript';

// Resolve only Angular decorators, including named aliases and namespace imports.
function angularNames(source: ts.SourceFile) {
  const names = new Map<string, string>();
  const namespaces = new Set<string>();
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)
        || statement.moduleSpecifier.text !== '@angular/core') continue;
    const bindings = statement.importClause?.namedBindings;
    if (!bindings) continue;
    if (ts.isNamespaceImport(bindings)) namespaces.add(bindings.name.text);
    else for (const item of bindings.elements) names.set(item.name.text, (item.propertyName ?? item.name).text);
  }
  return (expression: ts.Expression) => {
    if (ts.isIdentifier(expression)) return names.get(expression.text);
    if (ts.isPropertyAccessExpression(expression) && ts.isIdentifier(expression.expression)
        && namespaces.has(expression.expression.text)) return expression.name.text;
    return undefined;
  };
}

export function checkComponents(files: ReadonlyMap<string, string>): string[] {
  const problems: string[] = [];
  const folders = new Map<string, string>();
  for (const [file, text] of files) {
    if (!file.endsWith('.ts')) continue;
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    const angular = angularNames(source);
    const report = (message: string) => problems.push(file + ': ' + message);
    for (const component of source.statements.filter(ts.isClassDeclaration)) {
      for (const { expression } of ts.getDecorators(component) ?? []) {
        if (!ts.isCallExpression(expression)) continue;
        const kind = angular(expression.expression);
        if (kind === 'NgModule') report('NgModule is not allowed');
        if (kind !== 'Component') continue;
        const folder = path.dirname(file);
        if (folders.has(folder)) report('shares a folder with ' + folders.get(folder));
        folders.set(folder, file);
        const metadata = expression.arguments[0];
        if (!metadata || !ts.isObjectLiteralExpression(metadata)) {
          report('cannot inspect component metadata');
          continue;
        }
        const values = new Map<string, ts.Expression>();
        for (const property of metadata.properties) {
          if (!ts.isPropertyAssignment(property) ||
              !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) {
            report('cannot inspect property ' + property.getText());
            continue;
          }
          const key = property.name.text;
          if (key === 'template' || key === 'styles') report('inline ' + key);
          values.set(key, property.initializer);
        }
        // Standalone is the default for this project.
        const standalone = values.get('standalone');
        if (standalone && standalone.kind !== ts.SyntaxKind.TrueKeyword) report('component must be standalone');
        for (const member of component.members) {
          if (!ts.isPropertyDeclaration(member)) continue;
          for (const decorator of ts.getDecorators(member) ?? []) {
            const binding = decorator.expression;
            const name = angular(ts.isCallExpression(binding) ? binding.expression : binding);
            if (name === 'Input' || name === 'Output') report('replace @' + name + ' with a signal API');
          }
          // Timers, abort controllers and other private resources do not represent view state.
          const modifiers = ts.getCombinedModifierFlags(member);
          if (modifiers & (ts.ModifierFlags.Readonly | ts.ModifierFlags.Private) || ts.isPrivateIdentifier(member.name)) continue;
          report(member.name.getText() + ' is mutable view state. Use a readonly signal');
        }
        const checkFile = (url: ts.Expression | undefined, extension: string) => {
          if (!url || !ts.isStringLiteralLike(url) || !url.text.endsWith(extension)) {
            report('expected an external ' + extension + ' file');
            return;
          }
          const target = path.join(folder, url.text);
          if (path.isAbsolute(url.text) || path.dirname(target) !== folder) report(target + ' must be in the same folder');
          if (!files.has(target)) report('missing ' + target);
        };
        checkFile(values.get('templateUrl'), '.html');
        const styles = values.get('styleUrls');
        if (styles && ts.isArrayLiteralExpression(styles) && styles.elements.length) {
          for (const url of styles.elements) checkFile(url, '.scss');
        } else checkFile(values.get('styleUrl'), '.scss');
      }
    }
  }
  if (!folders.size) problems.push('No Angular components found');
  return problems;
}
