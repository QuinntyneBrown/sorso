import { IN_UNIT, pricePerLitre } from '../domain/conversion';
import type { Listed } from '../domain/leaderboard';
import { UNIT_NAMES } from '../units/unit-names';
import type { Unit } from '../units/unit-store';
import { calculate, compareToHero, typedPerLitre, type CalcInput } from '../domain/calculator';
import { parseCalculatorField } from '../domain/calculator-input';

type Clarification = 'price' | 'count' | 'size' | 'invalid';

/** Only the shopper can supply a sticker price and pack size. */
export function dealIn(text: string): CalcInput | Clarification | undefined {
  const prices = text.match(/[+-]?\$\s*[\d.,]+/g) ?? [];
  const counts = [...text.matchAll(/([+-]?[\d.,]+)\s*(?:[×x]|[- ]?pack\b|bottles?\b|cans?\b)/gi)];
  const sizes = [...text.matchAll(/([+-]?[\d.,]+)\s*(ml|l|millilitres?|litres?)\b/gi)];
  const judging = /\b(good deal|worth it|good price|fair price|overpriced|bargain)\b/i.test(text);
  const limit = /\b(budget|have|spend|afford|under|less than|up to|at most)\b/i.test(text);
  if (!judging && (limit || !prices.length || (!counts.length && !sizes.length))) return undefined;
  if (!prices.length) return 'price';
  if (prices.length !== 1 || counts.length > 1 || sizes.length > 1) return 'invalid';
  if (!counts.length) return 'count';
  if (!sizes.length) return 'size';

  const cents = parseCalculatorField('price', prices[0].replace(/[.,]$/, ''));
  const count = parseCalculatorField('count', counts[0][1]);
  const [, size, unit] = sizes[0];
  const ml = parseCalculatorField('volume', /^l/i.test(unit) ? millilitres(size) : size);
  if ('error' in cents || 'error' in count || 'error' in ml) return 'invalid';
  return { basis: 'bottles', cents: cents.value, count: count.value, ml: ml.value };
}

/** Shift the decimal point exactly before checking the volume in millilitres. */
function millilitres(litres: string): string {
  if (!/^(?:\d+|\d*\.\d+)$/.test(litres)) return '';
  const [whole, fraction = ''] = litres.split('.');
  return whole + fraction.padEnd(3, '0').slice(0, 3) + '.' + fraction.slice(3);
}

const clarification: Record<Clarification, string> = {
  price: 'What is the price of the pack?',
  count: 'How many bottles or cans are in the pack?',
  size: 'How many millilitres are in each bottle? I need the size to compare your price.',
  invalid: 'Give one price, the number in the pack and the size of each one in mL.',
};

export function judge(input: CalcInput | Clarification, unit: Unit, hero?: Listed): string {
  if (typeof input === 'string') return clarification[input];
  const price = calculate(input)[IN_UNIT[unit]];
  const lead = `Your price is ${price} ${UNIT_NAMES[unit].per}.`;
  if (!hero) return `${lead} I have no current best buy for comparison.`;
  const { direction, delta, percent } = compareToHero(typedPerLitre(input), pricePerLitre(hero.offer)!);
  const gap = direction === 'the same' ? 'the same as' : `${delta} (${percent}%) ${direction} than`;
  return `${lead} For 24 × 500 mL that is ${gap} the best buy.`;
}
