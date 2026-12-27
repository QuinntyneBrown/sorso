// Il Sorso, the value score. Exact fractions, rounded once; nothing here is stored.
import type { Offer } from './catalog.ts';
import { caseCents, pricePerLitre, wholeCents, type Rational } from './conversion.ts';
import { isShelfPrice, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

/** Still water is scored against still, sparkling against sparkling. */
export type Kind = 'still' | 'sparkling';
export interface Cohort { n: number; higher: number; equal: number }
export interface Score { total: number; p: Rational; d: Rational; f: Rational; cohort: Cohort }
export type NotRated = 'expired' | 'stale' | 'upcoming' | 'size not published' | 'shelf price';

/** The share of each component in the score, in percent. Taste is the shopper's to judge, so it is not scored. */
export const WEIGHTS = { p: 60, d: 25, f: 15 } as const;

export const kindOf = ({ water }: Pick<Offer, 'water'>): Kind => (water === 'sparkling' ? 'sparkling' : 'still');

const ratio = (num: number, den: number): Rational => ({ num: BigInt(num), den: BigInt(den) });

/** 100 next door, nothing from 20 km; distances are recorded to the hundredth of a kilometre. */
export const distanceComponent = (drivingKm: number) => ratio(Math.max(0, 2000 - Math.round(drivingKm * 100)), 20);

/** 100 on the day of the check, nothing from seven days later. */
export const freshnessComponent = (ageDays: number) => ratio(100 * (7 - Math.min(7, Math.max(0, ageDays))), 7);

/** Why an offer has no score, or null when it is rankable: a current flyer price with a volume. */
export function notRatedReason({ offer, status }: Listed): NotRated | null {
  if (status.kind === 'expired' || status.kind === 'stale' || status.kind === 'upcoming') return status.kind;
  if (isShelfPrice(offer)) return 'shelf price';
  return pricePerLitre(offer) ? null : 'size not published';
}

function weighted(parts: [number, Rational][]): number {
  const sum = parts.reduce((total, [weight, { num, den }]) => ({ num: total.num * den + BigInt(weight) * num * total.den, den: total.den * den }), { num: 0n, den: 1n });
  // Half up to a whole number: the sum is in hundredths.
  return Number(wholeCents({ num: sum.num, den: sum.den * 100n }));
}

/** A score for every rankable offer, each against its own kind of water. Filters never reach this. */
export function scoreAll(listed: Listed[]): Map<string, Score> {
  const rankable = listed
    .filter((entry) => isCurrent(entry.status) && notRatedReason(entry) === null)
    .map((entry) => ({ ...entry, cents: caseCents(pricePerLitre(entry.offer)!), group: kindOf(entry.offer) }));
  return new Map(
    rankable.map(({ offer, store, status, cents, group }) => {
      const others = rankable.filter((other) => other.group === group && other.offer.id !== offer.id);
      const cohort = { n: others.length + 1, higher: others.filter((o) => o.cents > cents).length, equal: others.filter((o) => o.cents === cents).length };
      const p = cohort.n === 1 ? ratio(50, 1) : ratio(100 * (2 * cohort.higher + cohort.equal), 2 * (cohort.n - 1));
      const d = distanceComponent(store.drivingKm);
      const f = freshnessComponent(status.ageDays);
      return [offer.id, { total: weighted([[WEIGHTS.p, p], [WEIGHTS.d, d], [WEIGHTS.f, f]]), p, d, f, cohort }];
    }),
  );
}

const compare = <T extends number | bigint | string>(a: T, b: T) => (a < b ? -1 : a > b ? 1 : 0);

/** Highest score, then lower exact price per litre, shorter drive, later check, and id by code point. */
export const compareByValue = (scores: Map<string, Score>) => (a: Listed, b: Listed): number => {
  const x = pricePerLitre(a.offer)!;
  const y = pricePerLitre(b.offer)!;
  return (
    compare(scores.get(b.offer.id)!.total, scores.get(a.offer.id)!.total) ||
    compare(x.num * y.den, y.num * x.den) ||
    compare(a.store.drivingKm, b.store.drivingKm) ||
    compare(Date.parse(b.offer.verifiedAt), Date.parse(a.offer.verifiedAt)) ||
    compare(a.offer.id, b.offer.id)
  );
};
