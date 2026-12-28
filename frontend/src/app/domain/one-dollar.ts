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
