import type { Routes } from '@angular/router';
import { routes } from './app.routes';

function paths(items: Routes): string[] {
  return items.flatMap(route => [route.path ?? '', ...paths(route.children ?? [])]);
}

// Traces to: L2-054.1
it('registers only public shopping paths and the fallback', () => {
  expect(paths(routes).sort()).toEqual(['', '**', 'chat', 'compare', 'deal/:id', 'guide', 'lista', 'store/:id']);
});
