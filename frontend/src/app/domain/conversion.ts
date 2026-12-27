// Exact conversion on integers. Money is a fraction of cents and is rounded once, at display.
import type { Offer } from './catalog.ts';

type Priced = Pick<Offer, 'price' | 'basis' | 'volumeMl'>;

/** The reason a price cannot be used, or null. A pack needs a positive volume. */
export function priceError(offer: Priced): string | null {
  if (!(offer.price > 0)) return 'price must be greater than zero';
  if (offer.basis === 'pack' && !(offer.volumeMl && offer.volumeMl.min > 0)) return 'volumeMl must give a positive volume for a pack';
  return null;
}

export interface Rational { num: bigint; den: bigint }
export interface UnitPrices { perLitre: string; perBottle: string; perCase: string }

/** One 500 mL bottle, and the 24 of them everything is compared by. */
export const BOTTLE_ML = 500;
export const CASE_ML = 24 * BOTTLE_ML;

const times = (a: Rational, num: bigint, den = 1n): Rational => ({ num: a.num * num, den: a.den * den });

/** Cents per litre from a price in cents for a volume in millilitres. */
export const perLitreFrom = (cents: Rational, ml: Rational): Rational => times(cents, 1000n * ml.den, ml.num);

/** Cents per litre, or null when the price has no volume. A volume range uses its smallest. */
export function pricePerLitre(offer: Priced): Rational | null {
  if (offer.basis === 'unsized' || priceError(offer)) return null;
  return perLitreFrom({ num: BigInt(Math.round(offer.price * 100)), den: 1n }, { num: BigInt(offer.volumeMl!.min), den: 1n });
}

/** Half up to the whole cent. */
export const wholeCents = ({ num, den }: Rational): bigint => (2n * num + den) / (2n * den);

/** The cost of a volume, exact. */
export const costOf = (perLitre: Rational, ml: number): Rational => times(perLitre, BigInt(ml), 1000n);

/** Whole cents for 24 × 500 mL. Prices are ranked by this: a litre is so cheap that whole cents of it hide real gaps. */
export const caseCents = (perLitre: Rational): bigint => wholeCents(costOf(perLitre, CASE_ML));

/** Rounds half up to the cent and writes it as $1,234.56. */
export function formatCad(amount: Rational): string {
  const cents = wholeCents(amount);
  const dollars = String(cents / 100n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `$${dollars}.${String(cents % 100n).padStart(2, '0')}`;
}

export function unitPrices(offer: Priced): UnitPrices | null {
  const perLitre = pricePerLitre(offer);
  return perLitre && convert(perLitre);
}

/** One exact $/L as the price of the chosen unit, still exact. */
export const inUnit = (perLitre: Rational, unit: 'L' | 'bottle' | 'case'): Rational =>
  unit === 'L' ? perLitre : costOf(perLitre, unit === 'bottle' ? BOTTLE_ML : CASE_ML);

/** The three prices of one exact $/L, each rounded once from it. */
export function convert(perLitre: Rational): UnitPrices {
  return { perLitre: formatCad(perLitre), perBottle: formatCad(inUnit(perLitre, 'bottle')), perCase: formatCad(inUnit(perLitre, 'case')) };
}

/** Which of the three each unit reads. */
export const IN_UNIT = { L: 'perLitre', bottle: 'perBottle', case: 'perCase' } as const;
