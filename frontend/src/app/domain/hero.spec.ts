import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { listOffers } from './leaderboard.ts';
import { selectHero } from './hero.ts';

const listed = listOffers(fixture.offers as Offer[], fixture.stores as Store[], Date.parse('2026-12-27T12:00:00-05:00'));

// Traces to: L2-001.5, L2-035.5 (part)
it('keeps the lower and equal shelf observations separate from tied flyers', () => {
  const pick = selectHero(listed)!;
  expect(pick.hero.offer.id).toBe('foodbasics-selection-spring-24x500-329');
  expect(pick.alsoAt).toHaveLength(0);
  expect(pick.shelfPrices.map((entry) => entry.offer.id)).toEqual([
    'nofrills-shelf-spring-24x500-298', 'rcss-shelf-spring-24x500-329',
  ]);
  const noLower = listed.filter((entry) => entry.store.id !== 'nofrills-vitos');
  const equal = selectHero(noLower)!;
  expect(equal.shelfPrices).toEqual([pick.shelfPrices[1]]);
  expect(equal.hero).toBe(pick.hero);
});

const atStores = (...ids: string[]) => listed.filter((entry) => ids.includes(entry.store.id));

// Traces to: L2-003.2, L2-035.3 (part)
it('does not quote a median or saving with only two comparable prices', () => {
  const pick = selectHero(atStores('foodbasics-hurontario', 'metro-iona'))!;
  expect(pick.count).toBe(2);
  expect(pick.saving).toBeNull();
});

// Traces to: L2-003.3
it('claims no saving when the flyer is at or above the usual price', () => {
  for (const store of ['foodbasics-hurontario', 'metro-iona']) {
    const pick = selectHero(atStores(store, 'nofrills-vitos', 'rcss-mavis'))!;
    expect(pick.count).toBe(3);
    expect(pick.saving).toBeNull();
  }
});

const winner = listed.find(({ offer }) => offer.id === 'foodbasics-selection-spring-24x500-329')!;
const next = listed.find(({ offer }) => offer.id === 'metro-eska-spring-24x500-599')!;

// Traces to: L2-001.1, L2-001.2
it('passes over cheaper offers that cannot win', () => {
  expect(selectHero([...listed].reverse())!.hero).toBe(winner);
  const { offer, store, status } = winner;
  const ineligible: typeof listed = [
    { ...winner, offer: { ...offer, water: 'sparkling' } },
    { ...winner, offer: { ...offer, basis: 'unsized', volumeMl: null } },
    ...atStores('nofrills-vitos').filter(({ offer }) => offer.verification === 'chain_shelf_price'),
    { ...winner, store: { ...store, inMississauga: false } },
    // The schema excludes closed stores. Even an unvalidated one must not win.
    { ...winner, store: { ...store, status: 'closed' as Store['status'] } },
    ...(['stale', 'expired', 'upcoming'] as const).map((kind) => ({ ...winner, status: { ...status, kind } })),
  ];
  expect(ineligible).toHaveLength(8);
  for (const cheaper of ineligible) expect(selectHero([cheaper, next])!.hero).toBe(next);
});

// Traces to: L2-001.3
it('breaks equal-price, equal-distance ties independently of catalog order', () => {
  const other = {
    ...next, offer: { ...next.offer, price: winner.offer.price },
    store: { ...next.store, drivingKm: winner.store.drivingKm },
  };
  for (const input of [[winner, other], [other, winner]]) {
    const pick = selectHero(input)!;
    expect(pick.hero).toBe(winner);
    expect(pick.alsoAt).toEqual([other]);
  }
});
