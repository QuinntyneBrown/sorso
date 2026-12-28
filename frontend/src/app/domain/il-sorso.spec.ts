import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { wholeCents, type Rational } from './conversion.ts';
import { compareByValue, distanceComponent, freshnessComponent, notRatedReason, scoreAll } from './il-sorso.ts';
import { listOffers, offerCents, type Listed } from './leaderboard.ts';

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


// Traces to: L2-014.1, L2-014.4 (part)
it('computes every fixture score by offer independently of input order', () => {
  const expected = {
    'foodbasics-selection-spring-24x500-329': 98,
    'metro-eska-spring-24x500-599': 36,
    'foodbasics-irresistible-sparkling-6x1l-444': 98,
    'metro-irresistible-sparkling-6x1l-549': 86,
    'rcss-pc-sparkling-1l-125': 74,
    'nofrills-pc-sparkling-12x355-575': 60,
    'rcss-pc-sparkling-12x355-575': 59,
    'metro-selection-sparkling-12x355-649': 46,
    'rcss-perrier-750': 34,
  };
  for (const rows of [listed, [...listed].reverse()]) {
    const result = scoreAll(rows);
    expect(Object.fromEntries([...result].map(([id, score]) => [id, score.total]))).toEqual(expected);
    expect(result).toEqual(scores);
  }
});

// Traces to: L2-014.2
it('recalculates both still scores on Dec 30', () => {
  const later = scoreAll(listedOn('2026-12-30'));
  expect(later.get('foodbasics-selection-spring-24x500-329')?.total).toBe(91);
  expect(later.get('metro-eska-spring-24x500-599')?.total).toBe(29);
});

// Traces to: L2-014.3 (part)
it('omits every ineligible offer and identifies why it was excluded', () => {
  const still = 'foodbasics-selection-spring-24x500-329';
  const shelf = 'walmart-shelf-water-24x500-348';
  // The clock cannot precede verification. Open the flyer on its last day, as in the browser test.
  const future = structuredClone(listed.find(row => row.offer.id === still)!.offer);
  future.window!.from = future.window!.to;
  const upcoming = listOffers([future], fixture.stores as Store[], Date.parse(fixture.metadata.verifiedAt));
  expect(notRatedReason(upcoming[0])).toBe('upcoming');
  expect(scoreAll(upcoming).size).toBe(0);
  for (const [day, id, reason] of [
    ['2026-12-31', still, 'expired'],
    ['2026-12-27', shelf, 'shelf price'],
    ['2027-01-04', shelf, 'stale'],
    ['2026-12-27', 'foodbasics-sanpellegrino-perrier-899', 'size not published'],
  ]) {
    const rows = listedOn(day);
    expect(notRatedReason(rows.find(row => row.offer.id === id)!)).toBe(reason);
    expect(scoreAll(rows).has(id)).toBe(false);
  }
});


// Traces to: L2-015.1, L2-015.2
it('breaks a tied score by exact price, distance, verification instant and then id', () => {
  const near = listed.find(row => row.offer.id === 'nofrills-pc-sparkling-12x355-575')!;
  const far = listed.find(row => row.offer.id === 'rcss-pc-sparkling-12x355-575')!;
  const score = scores.get(near.offer.id)!;
  const compare = compareByValue(new Map([[near.offer.id, score], [far.offer.id, score]]));
  const winner = (first: Listed, second: Listed) => {
    for (const initial of [[first, second], [second, first]]) {
      expect(initial.sort(compare).sort(compare)).toEqual([first, second]);
    }
  };

  // Perturb one volume by a millilitre to give the nearer can a worse exact price at the same cent.
  const ml = near.offer.volumeMl!.min - 1;
  const dearer = { ...near, offer: { ...near.offer, volumeMl: { min: ml, max: ml } } };
  expect(offerCents(dearer.offer)).toBe(offerCents(far.offer));
  winner(far, dearer);

  const earlier = new Date(Date.parse(near.offer.verifiedAt) - 1000).toISOString();
  const older = { ...near, offer: { ...near.offer, verifiedAt: earlier } };
  winner(older, far);
  const sameDrive = { ...far, store: near.store };
  winner(sameDrive, older);
  winner(near, sameDrive);
});
