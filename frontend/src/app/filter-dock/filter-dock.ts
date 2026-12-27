import { Component, computed, input, model, output } from '@angular/core';
import type { Counts, Filters } from '../domain/filters';
import type { Sort } from '../domain/sort';

interface Quick {
  label: string;
  on: (filters: Filters) => boolean;
  offers: (counts: Counts) => number;
  toggle: (filters: Filters) => Filters;
}

const flip = <T>(set: ReadonlySet<T>, value: T) => new Set(set.has(value) ? [...set].filter((other) => other !== value) : [...set, value]);

/** The shortcuts the design puts in reach of a thumb (L2-018.5). Each is one of the ordinary filters. */
const QUICK: Quick[] = [
  { label: 'Still', on: (f) => f.kind === 'still', offers: (c) => c.kind.still, toggle: (f) => ({ ...f, kind: f.kind === 'still' ? null : 'still' }) },
  { label: 'Sparkling', on: (f) => f.kind === 'sparkling', offers: (c) => c.kind.sparkling, toggle: (f) => ({ ...f, kind: f.kind === 'sparkling' ? null : 'sparkling' }) },
  { label: 'Within 5 km', on: (f) => f.maxKm === 5, offers: (c) => c.maxKm[5], toggle: (f) => ({ ...f, maxKm: f.maxKm === 5 ? null : 5 }) },
  { label: 'Store brand', on: (f) => f.label === 'store', offers: (c) => c.label.store, toggle: (f) => ({ ...f, label: f.label === 'store' ? null : 'store' }) },
  { label: 'Cans', on: (f) => f.pack.has('cans'), offers: (c) => c.pack.cans, toggle: (f) => ({ ...f, pack: flip(f.pack, 'cans') }) },
];

/** Below 768px the sort and the way into the filters sit in a dock above the tab bar; from there the ribbon takes over. */
@Component({
  selector: 'app-filter-dock',
  templateUrl: './filter-dock.html',
  styleUrl: './filter-dock.scss',
})
export class FilterDock {
  readonly filters = model.required<Filters>();
  readonly sort = model.required<Sort>();
  readonly counts = input.required<Counts>();
  /** How many filters are on. */
  readonly active = input.required<number>();
  readonly opened = output<HTMLElement>();

  protected readonly quick = computed(() =>
    QUICK.map((choice) => {
      const pressed = choice.on(this.filters());
      return { label: choice.label, pressed, disabled: !pressed && !choice.offers(this.counts()), toggle: choice.toggle };
    }),
  );

  /** With every chip disabled the scrolling row itself has to take the keyboard. */
  protected readonly idle = computed(() => this.quick().every((choice) => choice.disabled));

  protected toggle(toggle: Quick['toggle']): void {
    this.filters.update(toggle);
  }

  protected open(event: Event): void {
    this.opened.emit(event.currentTarget as HTMLElement);
  }
}
