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
  const offers = listed.filter(({ status }) => isCurrent(status)).map(({ offer }) => offer);
  return measureLevels(offers, (level) => level, leaderId);
}

/** Compare includes the selected historical prices. Changing columns must not rescale the water. */
export function comparisonLevels(offers: Offer[]) {
  return measureLevels(offers, (level, count) => {
    // One 500 mL bottle is 50 hundredths of a litre. Round once, from the original count.
    const hundredths = wholeCents({ num: count.num * 50n, den: count.den });
    return { ...level, litres: (Number(hundredths) / 100).toFixed(2) };
  });
}

function measureLevels<T>(offers: Offer[], render: (level: WaterLevel, count: Rational) => T, leaderId?: string) {
  const counts = new Map<string, Rational>();
  let most: Rational | undefined;
  for (const offer of offers) {
    const count = bottlesPerDollar(offer);
    if (!count) continue;
    counts.set(offer.id, count);
    if (!most || count.num * most.den > most.num * count.den) most = count;
  }
  const levels = new Map<string, T>();
  if (!most) return levels;
  const leader = leaderId && counts.get(leaderId);
  for (const [id, count] of counts) {
    const at = (width: bigint, reference: Rational) =>
      Number(wholeCents({ num: width * count.num * reference.den, den: count.den * reference.num }));
    const fill = leader ? Math.min(at(85n, leader), at(97n, most)) : at(94n, most);
    levels.set(id, render({ tenths: bottleTenths(count), fill }, count));
  }
  return levels;
}
