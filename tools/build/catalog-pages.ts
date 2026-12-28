import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** The static build and the fixture host use the same physical pages for catalog records. */
export function writeCatalogPages(index: string, catalog: string, root: string): void {
  const { stores, offers }: Record<'stores' | 'offers', { id: string }[]> = JSON.parse(readFileSync(catalog, 'utf8'));
  for (const [section, entries] of [['store', stores], ['deal', offers]] as const) {
    for (const { id } of entries) {
      if (!/^[a-z0-9][a-z0-9-]{0,127}$/.test(id)) throw new Error('Invalid catalog page id');
      const folder = path.join(root, section, id);
      mkdirSync(folder, { recursive: true });
      copyFileSync(index, path.join(folder, 'index.html'));
    }
  }
}
