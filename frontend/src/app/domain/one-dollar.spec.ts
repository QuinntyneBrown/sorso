import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer } from './catalog.ts';
import { bottlesPerDollar, bottleTenths } from './one-dollar.ts';

const offers = fixture.offers as Offer[];
const foodBasics = offers.find((offer) => offer.id === 'foodbasics-selection-spring-24x500-329')!;
const metro = offers.find((offer) => offer.id === 'metro-eska-spring-24x500-599')!;

// Traces to: L2-062.2 (part)
it('counts bottles from the exact price and rounds only the final tenths', () => {
  const count = bottlesPerDollar(foodBasics)!;
  expect(count.num * 329n).toBe(count.den * 2400n);
  expect(bottleTenths(count)).toBe(73);
  expect(bottleTenths(bottlesPerDollar(metro)!)).toBe(40);
  expect(bottleTenths({ num: 1n, den: 4n })).toBe(3);
  expect(bottlesPerDollar(offers.find((offer) => offer.basis === 'unsized')!)).toBeNull();
});
