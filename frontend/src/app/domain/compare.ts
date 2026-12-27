// What the comparator works out: the cost of 24 × 500 mL, the lowest, and which to take.
import { caseCents, pricePerLitre } from './conversion.ts';
import { isShelfPrice, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

/** Cost of 24 × 500 mL (12 L) in whole cents, or null when the price has no volume. */
export function casePrice(entry: Listed): bigint | null {
  const perLitre = pricePerLitre(entry.offer);
  return perLitre && caseCents(perLitre);
}

export interface Comparison {
  /** The lowest case cost, when there are two or more to set against each other. */
  lowest: bigint | null;
  /** Every offer at that cost. */
  cheapestIds: ReadonlySet<string>;
}

export function buildComparison(entries: Listed[]): Comparison {
  const costs = entries.flatMap((entry) => {
    const cents = casePrice(entry);
    return cents === null ? [] : [{ id: entry.offer.id, cents }];
  });
  if (costs.length < 2) return { lowest: null, cheapestIds: new Set() };
  const lowest = costs.reduce((least, { cents }) => (cents < least ? cents : least), costs[0].cents);
  return { lowest, cheapestIds: new Set(costs.filter((cost) => cost.cents === lowest).map((cost) => cost.id)) };
}

/**
 * The offer to take and the one it beats, from current prices from a flyer with a volume, or null when fewer
 * than two can be called. Equal costs go to the nearer store.
 */
export function call(entries: Listed[]): { winner: Listed; next: Listed; cents: bigint; less: bigint } | null {
  const [winner, next] = entries
    .filter((entry) => isCurrent(entry.status) && !isShelfPrice(entry.offer) && casePrice(entry) !== null)
    .sort((a, b) => Number(casePrice(a)! - casePrice(b)!) || a.store.drivingKm - b.store.drivingKm || a.offer.id.localeCompare(b.offer.id));
  if (!next) return null;
  const cents = casePrice(winner)!;
  return { winner, next, cents, less: casePrice(next)! - cents };
}
