import { Component, input, model } from '@angular/core';
import type { Brand } from '../domain/catalog';
import { BRAND_CHOICES, type Counts, type Filters } from '../domain/filters';
import type { Kind } from '../domain/il-sorso';

/** One inline choice replaces only that filter. The dialog can also choose several. */
@Component({
  selector: 'app-filter-sentence',
  templateUrl: './filter-sentence.html',
  styleUrl: './filter-sentence.scss',
})
export class FilterSentence {
  readonly filters = model.required<Filters>();
  readonly counts = input.required<Counts>();

  protected readonly kinds: Kind[] = ['still', 'sparkling'];
  protected readonly brands = Object.keys(BRAND_CHOICES) as Brand[];
  protected readonly brandNames = BRAND_CHOICES;

  protected chooseKind(value: string): void {
    this.filters.update(filters => ({ ...filters, kind: value === 'any' ? null : value as Kind }));
  }

  protected chooseBrand(value: string): void {
    this.filters.update(filters => ({ ...filters, brand: new Set(value ? [value as Brand] : []) }));
  }
}
