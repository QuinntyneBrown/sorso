import { isCurrent } from './offer-status.ts';
import { stillWater } from './hero.ts';
import type { Listed } from './leaderboard.ts';
import type { Offer } from './catalog.ts';
import { BOTTLE_ML, costOf, pricePerLitre, type Rational, wholeCents } from './conversion.ts';

/** Divide 100 cents by the exact cost of one 500 mL bottle (L2-062.2). */
export function bottlesPerDollar(offer: Offer): Rational | null {
  const price = pricePerLitre(offer);
  if (!price) return null;
  const bottle = costOf(price, BOTTLE_ML);
  return { num: 100n * bottle.den, den: bottle.num };
}

export const bottleTenths = ({ num, den }: Rational) => Number(wholeCents({ num: num * 10n, den }));

/** Use the same current still flyers as the best buy. Subtract before rounding. */
export function dollarComparison(listed: Listed[]) {
  const [first, second] = stillWater(listed);
  if (!first) return null;
  const a = bottlesPerDollar(first.offer)!;
  const best = { entry: first, tenths: bottleTenths(a) };
  if (!second) return { best, next: null, extra: null };
  const b = bottlesPerDollar(second.offer)!;
  const extra = bottleTenths({ num: a.num * b.den - b.num * a.den, den: a.den * b.den });
  return { best, next: { entry: second, tenths: bottleTenths(b) }, extra };
}

export interface WaterLevel { tenths: number; fill: number }

/** Row levels include current shelf observations. Ranking and the two-flyer comparison do not. */
export function waterLevels(listed: Listed[], leaderId?: string): Map<string, WaterLevel> {
  const counts = new Map<string, Rational>();
  let most: Rational | undefined;
  for (const { offer, status } of listed) {
    if (!isCurrent(status)) continue;
    const count = bottlesPerDollar(offer);
    if (!count) continue;
    counts.set(offer.id, count);
    if (!most || count.num * most.den > most.num * count.den) most = count;
  }
  const levels = new Map<string, WaterLevel>();
  if (!most) return levels;
  const leader = leaderId && counts.get(leaderId);
  for (const [id, count] of counts) {
    const at = (width: bigint, reference: Rational) =>
      Number(wholeCents({ num: width * count.num * reference.den, den: count.den * reference.num }));
    const fill = leader ? Math.min(at(85n, leader), at(97n, most)) : at(94n, most);
    levels.set(id, { tenths: bottleTenths(count), fill });
  }
  return levels;
}
