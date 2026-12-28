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
