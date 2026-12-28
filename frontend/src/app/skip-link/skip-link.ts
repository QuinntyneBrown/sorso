import { Component, input } from '@angular/core';

@Component({
  selector: 'app-skip-link',
  templateUrl: './skip-link.html',
  styleUrl: './skip-link.scss',
})
export class SkipLink {
  readonly target = input.required<HTMLElement>();

  protected skip(event: Event): void {
    // The document base points home, even on a nested route.
    event.preventDefault();
    this.target().focus({ preventScroll: true });
    this.target().scrollIntoView({ block: 'start' });
  }
}
