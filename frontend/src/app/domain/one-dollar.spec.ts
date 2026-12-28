import fixture from '../../../e2e/fixtures/catalog.source.json';
import { listOffers } from './leaderboard.ts';
import type { Store, Offer } from './catalog.ts';
import { bottlesPerDollar, bottleTenths, comparisonLevels, dollarComparison, stickerWater, waterLevels } from './one-dollar.ts';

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

// Traces to: L2-006.10 (part), L2-062.2 (part)
it('measures current water levels against the most water without changing flyer ranks', () => {
  const levels = waterLevels([...listed].reverse());
  expect(levels.size).toBe(14);
  expect(levels.get('nofrills-shelf-spring-24x500-298')).toEqual({ tenths: 81, fill: 94 });
  expect(levels.get(foodBasics.id)).toEqual({ tenths: 73, fill: 85 });
  expect(levels.get(metro.id)).toEqual({ tenths: 40, fill: 47 });
  expect(levels.get('rcss-perrier-750')).toEqual({ tenths: 7, fill: 8 });
  expect(levels.has('nofrills-perrier-699')).toBe(false);
  expect(waterLevels([]).size).toBe(0);
  const past = listOffers(offers, fixture.stores as Store[], Date.parse('2026-12-31T00:00:00-05:00'));
  expect(waterLevels(past).has(foodBasics.id)).toBe(false);
});

// Traces to: L2-025.9 (part), L2-062.2 (part)
it('measures comparison litres and bottle counts before rounding either one', () => {
  const levels = comparisonLevels(offers);
  expect(levels.get(foodBasics.id)).toEqual({ litres: '3.65', tenths: 73, fill: 85 });
  expect(levels.get(metro.id)).toEqual({ litres: '2.00', tenths: 40, fill: 47 });
  expect(levels.get('nofrills-shelf-spring-24x500-298')).toEqual({ litres: '4.03', tenths: 81, fill: 94 });
  expect(levels.has('nofrills-perrier-699')).toBe(false);
  expect(comparisonLevels([]).size).toBe(0);
});

// Traces to: L2-062.2 (part), L2-010.3 (part)
it('keeps the sticker volume exact even at either end of the drawing', () => {
  const scale = bottlesPerDollar(foodBasics);
  expect(stickerWater({ num: 539n, den: 20n }, scale)).toEqual({ volume: '3.71 L', fill: 95.63 });
  expect(stickerWater({ num: 125n, den: 1n }, scale).volume).toBe('800 mL');
  expect(stickerWater({ num: 1n, den: 10000n }, null)).toEqual({ volume: '1,000,000 L', fill: 100 });
  expect(stickerWater({ num: 1000000000n, den: 1n }, null)).toEqual({ volume: 'less than 1 mL', fill: 3 });
});
