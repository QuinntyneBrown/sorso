import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { scoreAll } from './il-sorso.ts';
import { board, listOffers } from './leaderboard.ts';
import { sortRanked } from './sort.ts';

const listed = listOffers(fixture.offers as Offer[], fixture.stores as Store[], Date.parse('2026-12-27T12:00:00-05:00'));
const scores = scoreAll(listed);

// Traces to: L2-017.1
it('orders equal prices by road distance, then higher score, then stable offer ID', () => {
  const [near, far] = board(listed).ranked.filter((row) => row.offer.id.endsWith('12x355-575'));
  const higher = scores.get(near.offer.id)!;
  const lower = scores.get(far.offer.id)!;
  // Exercise each key in isolation with the two equally priced fixture packs.
  const reversed = new Map([[near.offer.id, lower], [far.offer.id, higher]]);
  expect(sortRanked([far, near], 'price', reversed)).toEqual([near, far]);
  const sameDrive = { ...far, store: near.store };
  expect(sortRanked([near, sameDrive], 'price', reversed)).toEqual([sameDrive, near]);
  reversed.set(near.offer.id, higher);
  expect(sortRanked([sameDrive, near], 'price', reversed)).toEqual([near, sameDrive]);
});
