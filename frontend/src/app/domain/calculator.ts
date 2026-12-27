// A typed shelf price turned into true cost, with the sum written out.
import { caseCents, convert, formatCad, perLitreFrom, type Rational, type UnitPrices } from './conversion.ts';

export type CalcBasis = 'bottles' | 'pack';

export interface CalcInput {
  cents: Rational;
  basis: CalcBasis;
  /** One bottle's volume, or the whole pack's. */
  ml: Rational;
  count?: Rational;
}

/** The exact cents per litre of what was typed. */
export const typedPerLitre = ({ cents, basis, ml, count }: CalcInput): Rational =>
  perLitreFrom(cents, basis === 'bottles' ? { num: ml.num * count!.num, den: ml.den * count!.den } : ml);

export interface HeroComparison { direction: 'more' | 'less' | 'the same'; delta: string; percent: string }

/** How a price sits against the Best Buy of the Week, both for 24 × 500 mL and to the whole cent as shown. */
export function compareToHero(perLitre: Rational, hero: Rational): HeroComparison {
  const theirs = caseCents(hero);
  const difference = caseCents(perLitre) - theirs;
  const size = difference < 0n ? -difference : difference;
  const tenths = (2000n * size + theirs) / (2n * theirs);
  return {
    direction: difference > 0n ? 'more' : difference < 0n ? 'less' : 'the same',
    delta: formatCad({ num: size, den: 1n }),
    percent: `${tenths / 10n}.${tenths % 10n}`,
  };
}

export const calculate = (input: CalcInput): UnitPrices => convert(typedPerLitre(input));
