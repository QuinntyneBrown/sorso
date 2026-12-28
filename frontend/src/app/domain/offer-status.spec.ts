import { offerStatus } from './offer-status.ts';

const verifiedAt = '2026-12-27T09:00:00-05:00';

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
