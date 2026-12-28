import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { filterRecoveries, NO_FILTERS, type Filters } from './filters.ts';
import { listOffers } from './leaderboard.ts';

const stores = fixture.stores as Store[];
const listed = listOffers(fixture.offers as Offer[], stores, Date.parse('2026-12-27T12:00:00-05:00'));
const noMatch: Filters = { ...NO_FILTERS, brand: new Set(['eska']), pack: new Set(['cans']) };
const recover = (filters: Filters) => filterRecoveries(listed, filters, stores, (s) => s.name);

// Traces to: L2-044.4
it('suggests single removals first and leaves the original sets intact', () => {
  const choices = recover(noMatch);
  expect(choices.map((c) => [c.removed.map((item) => item.label), c.count])).toEqual([
    [['Eska'], 3], [['Cans'], 1],
  ]);
  expect(noMatch.brand.has('eska')).toBe(true);
  expect(noMatch.pack.has('cans')).toBe(true);
});

// Traces to: L2-044.4
it('returns each successful pair once with the remaining filters and lowest price', () => {
  const choices = recover({ ...noMatch, maxKm: 2 });
  expect(choices.map((c) => [c.removed.map((item) => item.label), c.count, c.lowest.offer.id])).toEqual([
    [['Eska', 'Cans'], 4, 'foodbasics-selection-spring-24x500-329'],
    [['Eska', 'Within 2 km'], 3, 'nofrills-pc-sparkling-12x355-575'],
    [['Cans', 'Within 2 km'], 1, 'metro-eska-spring-24x500-599'],
  ]);
  expect(choices[0].without).toEqual({ ...NO_FILTERS, maxKm: 2 });
  expect(choices[1].without.pack).toEqual(noMatch.pack);
  expect(choices[2].without.brand).toEqual(noMatch.brand);
});
