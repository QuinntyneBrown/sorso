import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { wholeCents, type Rational } from './conversion.ts';
import { distanceComponent, freshnessComponent, scoreAll } from './il-sorso.ts';
import { listOffers } from './leaderboard.ts';

const listedOn = (day: string) =>
  listOffers(fixture.offers as Offer[], fixture.stores as Store[], Date.parse(day + 'T12:00:00-05:00'));
const listed = listedOn('2026-12-27');
const scores = scoreAll(listed);
const hundredths = ({ num, den }: Rational) => wholeCents({ num: 100n * num, den });

// Traces to: L2-012.1
it('scores the two still offers against each other', () => {
  const first = scores.get('foodbasics-selection-spring-24x500-329')!;
  const second = scores.get('metro-eska-spring-24x500-599')!;
  expect(first.cohort).toEqual({ n: 2, higher: 1, equal: 0 });
  expect(second.cohort).toEqual({ n: 2, higher: 0, equal: 0 });
  expect(hundredths(first.p)).toBe(10000n);
  expect(hundredths(second.p)).toBe(0n);
});

// Traces to: L2-012.2
it('gives both tied cans half credit for one peer among the seven sparkling offers', () => {
  for (const store of ['nofrills', 'rcss']) {
    const { p, cohort } = scores.get(store + '-pc-sparkling-12x355-575')!;
    expect(cohort).toEqual({ n: 7, higher: 2, equal: 1 });
    expect(3n * p.num).toBe(125n * p.den);
    expect(hundredths(p)).toBe(4167n);
  }
});

// Traces to: L2-012.3
it('awards 50 for price when there are no peers', () => {
  const single = listed.find(row => row.offer.id === 'metro-eska-spring-24x500-599')!;
  const { p, cohort } = scoreAll([single]).get(single.offer.id)!;
  expect(cohort).toEqual({ n: 1, higher: 0, equal: 0 });
  expect(hundredths(p)).toBe(5000n);
});

// Traces to: L2-012.5
it('scores the two remaining offers exactly as if the expired prices had been removed', () => {
  const later = listedOn('2026-12-31');
  const survivors = later.filter(row => ['metro-irresistible-sparkling-6x1l-549', 'metro-selection-sparkling-12x355-649'].includes(row.offer.id));
  const after = scoreAll(later);
  expect(after.size).toBe(2);
  expect(after).toEqual(scoreAll(survivors));
  for (const score of after.values()) expect(score.cohort.n).toBe(2);
});


// Traces to: L2-013.1
it('retains hundredths of a kilometre and floors the distance component at zero', () => {
  expect(hundredths(distanceComponent(0))).toBe(10000n);
  expect(hundredths(distanceComponent(1.77))).toBe(9115n);
  expect(hundredths(distanceComponent(19.99))).toBe(5n);
  expect(hundredths(distanceComponent(20))).toBe(0n);
  expect(hundredths(distanceComponent(20.01))).toBe(0n);
});

// Traces to: L2-013.2
it('retains fractional freshness through day six and scores nothing after it', () => {
  expect(hundredths(freshnessComponent(-1))).toBe(10000n);
  expect(hundredths(freshnessComponent(0))).toBe(10000n);
  const sixth = freshnessComponent(6);
  expect(sixth.num * 7n).toBe(sixth.den * 100n);
  expect(hundredths(freshnessComponent(7))).toBe(0n);
  expect(hundredths(freshnessComponent(8))).toBe(0n);
});
