// Which offers the shopper's choices keep (L2-016). Choices within one filter combine with OR, filters with AND.
import type { Brand, Pack, Store } from './catalog.ts';
import { kindOf, type Kind } from './il-sorso.ts';
import { lowestOffer, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

export const BRAND_CHOICES: Record<Brand, string> = {
  selection: 'Selection', eska: 'Eska', aquafina: 'Aquafina', irresistible: 'Irresistible', pcBlueMenu: 'PC Blue Menu', perrier: 'Perrier', unnamed: 'Brand not named',
};
export const PACK_CHOICES: Record<Pack, string> = { small_bottles: 'Small bottles', large_bottles: '1 L bottles', cans: 'Cans', unstated: 'Size not given' };
export const LABEL_CHOICES = { store: 'Store brand', national: 'National brand' } as const;
export const KIND_CHOICES: Record<Kind, string> = { still: 'Still', sparkling: 'Sparkling' };
export const DISTANCES = [2, 5, 10] as const;

export type LabelChoice = keyof typeof LABEL_CHOICES;

export interface Filters {
  brand: ReadonlySet<Brand>;
  pack: ReadonlySet<Pack>;
  label: LabelChoice | null;
  kind: Kind | null;
  maxKm: number | null;
  store: string | null;
}

export const NO_FILTERS: Filters = { brand: new Set(), pack: new Set(), label: null, kind: null, maxKm: null, store: null };

/** Hundredths of a kilometre, so "2.00 km or less" is exact. */
const within = (km: number, max: number) => Math.round(km * 100) <= max * 100;

export function matches({ offer, store }: Listed, filters: Filters): boolean {
  return (
    (!filters.brand.size || filters.brand.has(offer.brand)) &&
    (!filters.pack.size || filters.pack.has(offer.pack)) &&
    (!filters.label || offer.label === filters.label) &&
    (!filters.kind || kindOf(offer) === filters.kind) &&
    (filters.maxKm === null || within(store.drivingKm, filters.maxKm)) &&
    (!filters.store || store.id === filters.store)
  );
}

export const applyFilters = (listed: Listed[], filters: Filters) => listed.filter((entry) => matches(entry, filters));

/** One choice that is on: what to call it, what taking it off leaves, and what to call taking it off. */
export interface ActiveFilter { key: string; label: string; drop: string; without: Filters }

const without = <T>(set: ReadonlySet<T>, value: T) => new Set([...set].filter((other) => other !== value));

/** Every choice that is on, in the order the controls are laid out. */
export function activeFilters(filters: Filters, stores: Store[], storeName: (store: Store) => string): ActiveFilter[] {
  const active: ActiveFilter[] = [];
  const add = (key: string, label: string, rest: Partial<Filters>, drop = `Let go of ${label}`) =>
    active.push({ key, label, drop, without: { ...filters, ...rest } });
  for (const value of filters.brand) add(`brand-${value}`, BRAND_CHOICES[value], { brand: without(filters.brand, value) });
  for (const value of filters.pack) add(`pack-${value}`, PACK_CHOICES[value], { pack: without(filters.pack, value) });
  if (filters.label) add('label', LABEL_CHOICES[filters.label], { label: null });
  if (filters.kind) add('kind', KIND_CHOICES[filters.kind], { kind: null });
  if (filters.maxKm !== null) add('maxKm', `Within ${filters.maxKm} km`, { maxKm: null }, `Drive past ${filters.maxKm} km`);
  const store = stores.find((other) => other.id === filters.store);
  if (store) add('store', storeName(store), { store: null });
  return active;
}

export interface Counts {
  brand: Record<Brand, number>;
  pack: Record<Pack, number>;
  label: Record<LabelChoice, number>;
  kind: Record<Kind, number>;
  maxKm: Record<number, number>;
}

const tally = <K extends string>(keys: K[], of: (entry: Listed) => K[], listed: Listed[]) => {
  const counts = Object.fromEntries(keys.map((key) => [key, 0])) as Record<K, number>;
  for (const entry of listed) for (const key of of(entry)) if (key in counts) counts[key] += 1;
  return counts;
};

const keys = <K extends string>(record: Record<K, unknown>) => Object.keys(record) as K[];

/** How many of the offers each choice would keep on its own; zero disables it (L2-016.4). */
export function optionCounts(listed: Listed[]): Counts {
  return {
    brand: tally(keys(BRAND_CHOICES), (e) => [e.offer.brand], listed),
    pack: tally(keys(PACK_CHOICES), (e) => [e.offer.pack], listed),
    label: tally(keys(LABEL_CHOICES), (e) => (e.offer.label === 'unspecified' ? [] : [e.offer.label]), listed),
    kind: tally(keys(KIND_CHOICES), (e) => [kindOf(e.offer)], listed),
    maxKm: Object.fromEntries(DISTANCES.map((max) => [max, listed.filter((e) => within(e.store.drivingKm, max)).length])),
  };
}

/** A change that brings back at least one current offer, with the cheapest price it recovers. */
export interface Recovery {
  key: string;
  removed: string[];
  without: Filters;
  count: number;
  lowest: Listed;
}

/** L2-044.4. Only suggest removing two choices if no single removal will do. */
export function filterRecoveries(listed: Listed[], filters: Filters, stores: Store[], storeName: (store: Store) => string): Recovery[] {
  const current = listed.filter((entry) => isCurrent(entry.status));
  const active = activeFilters(filters, stores, storeName);
  const check = (choice: ActiveFilter, first?: ActiveFilter): Recovery[] => {
    const kept = applyFilters(current, choice.without);
    const lowest = lowestOffer(kept);
    if (!lowest) return [];
    const dropped = first ? [first, choice] : [choice];
    return [{
      key: dropped.map((item) => item.key).join('+'),
      removed: dropped.map((item) => item.label),
      without: choice.without, count: kept.length, lowest,
    }];
  };
  const singles = active.flatMap((choice) => check(choice));
  if (singles.length) return singles;
  return active.flatMap((first, index) => {
    // Rebuild after the first removal so two choices in one set compose correctly.
    // The following choices now start at the removed choice's index.
    const remaining = activeFilters(first.without, stores, storeName);
    return remaining.slice(index).flatMap((second) => check(second, first));
  });
}
