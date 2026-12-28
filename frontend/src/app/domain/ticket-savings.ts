import { inUnit, pricePerLitre, wholeCents, type Rational } from './conversion.ts';
import { kindOf, type Kind } from './il-sorso.ts';
import { board, type Listed } from './leaderboard.ts';

interface Cost { entry: Listed; price: Rational }
export interface TicketSaving {
  kind: Kind;
  low: Cost;
  high: Cost;
  less: Rational;
  lowestIds: ReadonlySet<string>;
}

/** Each range covers 12 L of one kind of water (L2-026.8). */
export function ticketSavings(entries: Listed[]): TicketSaving[] {
  const { ranked } = board(entries);
  const savings: TicketSaving[] = [];
  for (const kind of ['still', 'sparkling'] as const) {
    const costs = ranked
      .filter(({ offer }) => kindOf(offer) === kind)
      .map(entry => ({ entry, price: inUnit(pricePerLitre(entry.offer)!, 'case') }))
      .sort(({ price: a }, { price: b }) => Number(a.num * b.den - b.num * a.den));
    if (costs.length < 2) continue;

    const low = costs[0];
    const high = costs[costs.length - 1];
    const { price: a } = high;
    const { price: b } = low;
    const less = { num: a.num * b.den - b.num * a.den, den: a.den * b.den };
    const tied = costs.filter(cost => wholeCents(cost.price) === wholeCents(b));
    savings.push({ kind, low, high, less, lowestIds: new Set(tied.map(cost => cost.entry.offer.id)) });
  }
  return savings;
}
