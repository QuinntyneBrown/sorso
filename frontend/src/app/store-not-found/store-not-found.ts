import { Component, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

/** An address for a store that is not in the catalog (L2-020.5). */
@Component({
  selector: 'app-store-not-found',
  imports: [RouterLink],
  templateUrl: './store-not-found.html',
  styleUrl: './store-not-found.scss',
})
export class StoreNotFound {
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');

  constructor() {
    const title = inject(Title);
    afterNextRender(() => {
      title.setTitle('Store not found · sorso');
      this.heading().nativeElement.focus();
    });
  }
}
