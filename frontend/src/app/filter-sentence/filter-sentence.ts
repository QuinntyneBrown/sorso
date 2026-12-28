import { Component, input, model } from '@angular/core';
import type { Brand, Pack } from '../domain/catalog';
import { BRAND_CHOICES, DISTANCES, type Counts, type Filters } from '../domain/filters';
import type { Sort } from '../domain/sort';
import type { Kind } from '../domain/il-sorso';

/** One inline choice replaces only that filter. The dialog can also choose several. */
@Component({
  selector: 'app-filter-sentence',
  templateUrl: './filter-sentence.html',
  styleUrl: './filter-sentence.scss',
})
export class FilterSentence {
  readonly sort = model.required<Sort>();
  readonly filters = model.required<Filters>();
  readonly counts = input.required<Counts>();

  protected readonly kinds: Kind[] = ['still', 'sparkling'];
  protected readonly brands = Object.keys(BRAND_CHOICES) as Brand[];
  protected readonly brandNames = BRAND_CHOICES;
  protected readonly packs: Record<Pack, string> = {
    small_bottles: 'small bottles', large_bottles: '1 L bottles', cans: 'cans', unstated: 'packs with no size',
  };
  protected readonly packKeys = Object.keys(this.packs) as Pack[];
  protected readonly distances = DISTANCES;

  protected chooseSort(value: string): void {
    this.sort.set(value as Sort);
  }

  protected chooseKind(value: string): void {
    this.filters.update(filters => ({ ...filters, kind: value === 'any' ? null : value as Kind }));
  }

  protected choosePack(value: string): void {
    this.filters.update(filters => ({ ...filters, pack: new Set(value ? [value as Pack] : []) }));
  }

  protected chooseDistance(value: string): void {
    this.filters.update(filters => ({ ...filters, maxKm: value ? Number(value) : null }));
  }

  protected chooseBrand(value: string): void {
    this.filters.update(filters => ({ ...filters, brand: new Set(value ? [value as Brand] : []) }));
  }
}
