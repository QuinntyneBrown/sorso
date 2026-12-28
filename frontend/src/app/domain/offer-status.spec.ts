import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { caseCents } from './conversion.ts';
import { selectHero } from './hero.ts';
import { board, listOffers } from './leaderboard.ts';
import { offerStatus } from './offer-status.ts';

const verifiedAt = fixture.metadata.verifiedAt;

// Traces to: L2-032.1, L2-032.2
it('ends one flyer at the same Toronto midnight that opens the next', () => {
  const closing = { verifiedAt, window: { from: '2026-12-24', to: '2026-12-30' } };
  const opening = { verifiedAt, window: { from: '2026-12-31', to: '2027-01-06' } };
  const midnight = Date.parse('2026-12-31T05:00:00Z');
  expect(offerStatus(closing, midnight - 1000)).toMatchObject({ kind: 'endsToday', expiresAt: midnight });
  expect(offerStatus(opening, midnight - 1000).kind).toBe('upcoming');
  expect(offerStatus(closing, midnight).kind).toBe('expired');
  expect(offerStatus(opening, midnight).kind).toBe('active');
});

// Traces to: L2-032.3
it('measures a short daylight saving day by Toronto dates', () => {
  const flyer = { verifiedAt, window: { from: '2027-03-14', to: '2027-03-14' } };
  const start = Date.parse('2027-03-14T05:00:00Z');
  const end = Date.parse('2027-03-15T04:00:00Z');
  expect(offerStatus(flyer, start)).toMatchObject({ kind: 'endsToday', expiresAt: end });
  expect(offerStatus(flyer, end - 1000).kind).toBe('endsToday');
  expect(offerStatus(flyer, end).kind).toBe('expired');
});

// Traces to: L2-033.1, L2-033.2, L2-033.4
it('keeps day seven and removes the stale observation from both the board and median', () => {
  const sample = listOffers(fixture.offers as Offer[], fixture.stores as Store[], Date.parse(verifiedAt));
  const walmart = sample.find(({ offer }) => offer.id === 'walmart-shelf-water-24x500-348')!;
  const midnight = Date.parse('2026-12-31T05:00:00Z');
  expect(offerStatus(walmart.offer, midnight - 1000)).toEqual({ kind: 'active', ageDays: 7, expiresAt: midnight });
  const stale = offerStatus(walmart.offer, midnight);
  expect(stale).toMatchObject({ kind: 'stale', ageDays: 8 });
  // Hold every other observation constant to isolate the effect on the middle price.
  const after = sample.map(row => row === walmart ? { ...row, status: stale } : row);
  expect(board(after).unranked.map(row => row.offer)).not.toContain(walmart.offer);
  expect(caseCents(selectHero(sample)!.saving!.median)).toBe(348n);
  expect(caseCents(selectHero(after)!.saving!.median)).toBe(364n);
  const refreshed = { ...walmart.offer, verifiedAt: new Date(midnight).toISOString() };
  expect(offerStatus(refreshed, midnight)).toMatchObject({ kind: 'active', ageDays: 0 });
});

// Traces to: L2-032.5
it('uses the check instant for a device clock behind it', () => {
  const flyer = { verifiedAt, window: { from: '2026-12-24', to: '2026-12-30' } };
  const slow = Date.parse('2026-12-23T12:00:00-05:00');
  expect(offerStatus(flyer, slow)).toEqual(offerStatus(flyer, Date.parse(verifiedAt)));
});
