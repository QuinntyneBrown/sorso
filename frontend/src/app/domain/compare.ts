// What the comparator works out: the cost of 24 × 500 mL, the lowest, and which to take.
import { caseCents, pricePerLitre } from './conversion.ts';
import { kindOf } from './il-sorso.ts';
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

export type Decision =
  | { kind: 'mixed' | 'dated' | 'none' }
  | { kind: 'unsized'; missing: Listed[] }
  | { kind: 'shelf'; shelf: Listed; flyer?: Listed }
  | { kind: 'take'; winner: Listed; next: Listed; cents: bigint; less: bigint };

/** Compare like drinks only. Equal costs go to the nearer store. */
export function call(entries: Listed[]): Decision {
  if (new Set(entries.map(({ offer }) => kindOf(offer))).size > 1) return { kind: 'mixed' };
  const missing = entries.filter((entry) => casePrice(entry) === null);
  if (missing.length && entries.length - missing.length < 2) return { kind: 'unsized', missing };
  const current = entries
    .filter((entry) => isCurrent(entry.status) && casePrice(entry) !== null)
    .sort((a, b) => Number(casePrice(a)! - casePrice(b)!) || a.store.drivingKm - b.store.drivingKm || a.offer.id.localeCompare(b.offer.id));
  if (current.length < 2 && entries.some(({ status }) => !isCurrent(status))) return { kind: 'dated' };
  const [winner, next] = current.filter(({ offer }) => !isShelfPrice(offer));
  const shelf = current.find(({ offer }) => isShelfPrice(offer));
  if (shelf && (!winner || casePrice(shelf)! <= casePrice(winner)!)) {
    return { kind: 'shelf', shelf, flyer: winner };
  }
  if (!next) return { kind: 'none' };
  const cents = casePrice(winner)!;
  return { kind: 'take', winner, next, cents, less: casePrice(next)! - cents };
}
