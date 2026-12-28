import fixture from '../../../e2e/fixtures/catalog.source.json';
import type { Offer, Store } from './catalog.ts';
import { formatCad } from './conversion.ts';
import { listOffers } from './leaderboard.ts';
import { ticketSavings } from './ticket-savings.ts';

const listed = (day: string) => listOffers(fixture.offers as Offer[], fixture.stores as Store[], Date.parse(day));
const prices = listed('2026-12-27T12:00:00-05:00');
const [food, metro, fizz, metroFizz, cans, pc, tied, , , perrier, , shelf] = prices;

// Traces to: L2-026.8 (part)
it('takes the two ranges separately without reordering the ticket', () => {
  const ticket = [metroFizz, metro, shelf, food, fizz, perrier];
  const before = [...ticket];
  const result = ticketSavings(ticket);
  expect(result.map(s => [s.kind, formatCad(s.less)])).toEqual([['still', '$2.70'], ['sparkling', '$2.10']]);
  expect(ticket).toEqual(before);
  expect(ticketSavings([food, fizz, perrier, shelf])).toEqual([]);
  expect(ticketSavings(listed('2027-01-07T12:00:00-05:00'))).toEqual([]);
});

// Traces to: L2-026.8 (part), L2-009.1 (part)
it('keeps the fractional difference for cans until display, including zero for a tie', () => {
  const [range] = ticketSavings([cans, pc, tied]);
  // 74 cents over 4.26 L, scaled to 12 L.
  expect(range.less.num * 4260n).toBe(74n * 12000n * range.less.den);
  expect(range.lowestIds).toEqual(new Set([pc.offer.id, tied.offer.id]));
  expect(formatCad(ticketSavings([pc, tied])[0].less)).toBe('$0.00');
});
