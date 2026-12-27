import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  // The dossier is a child, so the page stays behind the drawer (L2-020.4).
  { path: '', component: Home, title: 'Best Buy of the Week · sorso', children: [{ path: 'store/:id', children: [] }] },
  // Loaded when asked for, so the home route never waits for it (L2-052).
  { path: 'compare', loadComponent: () => import('./compare-page/compare-page').then((m) => m.ComparePage), title: 'Compare · sorso' },
  { path: 'lista', loadComponent: () => import('./lista-page/lista-page').then((m) => m.ListaPage), title: 'La Mia Lista · sorso' },
  { path: 'deal/:id', loadComponent: () => import('./deal-page/deal-page').then((m) => m.DealPage), title: 'Deal card · sorso' },
  { path: 'guide', loadComponent: () => import('./guide-page/guide-page').then((m) => m.GuidePage), title: 'Guide · sorso' },
  { path: 'chat', loadComponent: () => import('./chat-page/chat-page').then((m) => m.ChatPage), title: 'Ask sorso · sorso' },
  { path: '**', component: NotFound, title: 'Page not found · sorso' },
];
