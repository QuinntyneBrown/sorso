import { DOCUMENT, Injectable, Injector, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, skip, tap } from 'rxjs';

/** After a route change, moves focus to the new view's heading. The first load is left alone. */
@Injectable({ providedIn: 'root' })
export class RouteFocus {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  private views = 0;

  /** Whether the view on screen was reached from another one here, so there is something to go back to. */
  navigatedInApp(): boolean {
    return this.views > 1;
  }

  start(): void {
    let previous = '';
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        tap(() => this.views++),
        map((event) => ({ event, from: previous, to: (previous = event.urlAfterRedirects) })),
        skip(1),
      )
      .subscribe(({ event, from, to }) => {
        // The drawer manages entry and dismissal over prices. A link out opens a new view.
        const dismissing = from.startsWith('/store/') && to.split(/[?#]/, 1)[0] === '/';
        if (dismissing || to.startsWith('/store/')) return;
        // The skip link asks for the prices themselves and focuses them.
        if (event.urlAfterRedirects.endsWith('#prices')) return;
        afterNextRender(() => this.document.querySelector<HTMLElement>('main h1')?.focus(), { injector: this.injector });
      });
  }
}
