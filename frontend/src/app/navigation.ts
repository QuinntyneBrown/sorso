import type { IsActiveMatchOptions } from '@angular/router';

export const CURRENT_VIEW: IsActiveMatchOptions = {
  paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored',
};

export interface NavigationItem {
  readonly path: string;
  readonly label: string;
  /** Language of the label when it is not English. */
  readonly lang: string | null;
}

export const NAVIGATION: readonly NavigationItem[] = [
  { path: '/', label: 'Prices', lang: null },
  { path: '/compare', label: 'Compare', lang: null },
  { path: '/lista', label: 'La Mia Lista', lang: 'it' },
  { path: '/guide', label: 'Guide', lang: null },
  { path: '/chat', label: 'Chat', lang: null },
];
