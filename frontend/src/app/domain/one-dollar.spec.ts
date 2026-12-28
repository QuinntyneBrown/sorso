import fixture from '../../../e2e/fixtures/catalog.source.json';
import { listOffers } from './leaderboard.ts';
import type { Store, Offer } from './catalog.ts';
import { bottlesPerDollar, bottleTenths, dollarComparison } from './one-dollar.ts';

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

const listed = listOffers(offers, fixture.stores as Store[], Date.parse('2026-12-27T12:00:00-05:00'));

// Traces to: L2-062.1 (part), L2-062.4 (part)
it('compares the cheapest two still flyers even when a shelf price buys more', () => {
  expect(dollarComparison([...listed].reverse())).toMatchObject({
    best: { entry: { offer: foodBasics }, tenths: 73 },
    next: { entry: { offer: metro }, tenths: 40 },
    extra: 33,
  });
});

// Traces to: L2-062.3 (part)
it('omits the difference with one flyer and the comparison with none', () => {
  const one = listed.filter(({ offer }) => offer.id !== metro.id);
  expect(dollarComparison(one)).toMatchObject({ best: { tenths: 73 }, next: null, extra: null });
  expect(dollarComparison(one.filter(({ offer }) => offer.id !== foodBasics.id))).toBeNull();
});
