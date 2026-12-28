import { Component, computed, input } from '@angular/core';
import type { ShelfAlternative } from '../domain/hero';
import { offerView } from '../offer-row/offer-view';

@Component({
  selector: 'app-shelf-notes',
  templateUrl: './shelf-notes.html',
  styleUrl: './shelf-notes.scss',
})
export class ShelfNotes {
  readonly alternatives = input.required<ShelfAlternative[]>();
  protected readonly notes = computed(() => this.alternatives().map(({ entry, matches }) => ({
    ...offerView(entry, 'case'), matches,
  })));
}
