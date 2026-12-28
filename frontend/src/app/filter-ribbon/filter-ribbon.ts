import { Component, input, model } from '@angular/core';
import type { Brand, Pack } from '../domain/catalog.ts';
import { BRAND_CHOICES, DISTANCES, KIND_CHOICES, LABEL_CHOICES, PACK_CHOICES, type Counts, type Filters, type LabelChoice } from '../domain/filters';
import type { Kind } from '../domain/il-sorso';

export interface StoreChoice { id: string; name: string; disabled: boolean }

const entries = <K extends string>(record: Record<K, string>) => Object.entries(record).map(([key, label]) => ({ key: key as K, label: label as string }));

const toggled = <T>(set: ReadonlySet<T>, value: T) => {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
};

/** The six filters. The ribbon shows them from 768px and the sheet below it; both change the same value. */
@Component({
  selector: 'app-filter-ribbon',
  templateUrl: './filter-ribbon.html',
  styleUrl: './filter-ribbon.scss',
})
export class FilterRibbon {
  readonly sheet = input(false);
  readonly filters = model.required<Filters>();
  readonly counts = input.required<Counts>();
  readonly stores = input.required<StoreChoice[]>();

  protected readonly brands = entries(BRAND_CHOICES);
  protected readonly packs = entries(PACK_CHOICES);
  protected readonly labels = entries(LABEL_CHOICES);
  protected readonly kinds = entries(KIND_CHOICES);
  protected readonly distances = DISTANCES;

  protected toggleBrand(value: Brand): void {
    this.filters.update((filters) => ({ ...filters, brand: toggled(filters.brand, value) }));
  }

  protected togglePack(value: Pack): void {
    this.filters.update((filters) => ({ ...filters, pack: toggled(filters.pack, value) }));
  }

  protected set(name: 'label' | 'kind' | 'maxKm' | 'store', event: Event): void {
    const chosen = (event.target as HTMLSelectElement).value;
    const value = chosen === '' || chosen === 'any' ? null : name === 'maxKm' ? Number(chosen) : (chosen as LabelChoice | Kind);
    this.filters.update((filters) => ({ ...filters, [name]: value }));
  }
}
