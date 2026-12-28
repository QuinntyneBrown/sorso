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
