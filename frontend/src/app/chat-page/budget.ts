import type { Offer } from '../domain/catalog';
import { parseCalculatorField } from '../domain/calculator-input';

/** Read only the shopper's money. Numbers for packs or kilometres cannot set a budget. */
export function budgetIn(text: string): number | 'invalid' | undefined {
  const amounts = text.match(/[+-]?\s*\$\s*[+\-]?[\d.,]*|[+-]?[\d.,]+\s+dollars?\b/gi);
  if (!amounts) return undefined;
  if (amounts.length !== 1) return 'invalid';
  // A sticker price for a particular pack is a different question.
  if (/\$\s*[\d.,]+\s+(?:for|per)\s+(?:a\b|\d)/i.test(text)
    && !/\b(budget|spend|afford|have)\b/i.test(text)) return undefined;
  const token = amounts[0].trim().replace(/\s+dollars?$/i, '').replace(/[.,]$/, '');
  const parsed = parseCalculatorField('price', token);
  return 'error' in parsed ? 'invalid' : Number(parsed.value.num);
}

type PackPrice = Pick<Offer, 'price' | 'pack' | 'basis' | 'advertisedUnit' | 'volumeMl'>;

/** Count only an unambiguous label backed by the listed volume. */
function perPack(offer: PackPrice): number | null {
  const { volumeMl, advertisedUnit } = offer;
  if (offer.basis === 'unsized' || !volumeMl || volumeMl.min !== volumeMl.max) return null;
  const parts = /^(?:(\d+)\s*[×x]\s*)?(\d+)\s*(mL|L)(?:\s+(?:bottles?|cans?))?$/i.exec(advertisedUnit);
  if (!parts || (!parts[1] && !/\b(bottle|can)$/i.test(advertisedUnit))) return null;
  const each = Number(parts[1] ?? 1);
  const ml = Number(parts[2]) * (parts[3].toLowerCase() === 'l' ? 1000 : 1);
  return each * ml === volumeMl.min ? each : null;
}

const centsOf = (offer: PackPrice) => BigInt(Math.round(offer.price * 100));

function purchase(offer: PackPrice, packs: number) {
  const each = perPack(offer);
  return {
    packs,
    total: BigInt(packs) * centsOf(offer),
    units: each === null ? null : packs * each,
    unit: offer.pack === 'cans' ? 'can' : 'bottle',
  };
}

export function withinBudget(offer: PackPrice, cents: number) {
  return purchase(offer, Number(BigInt(cents) / centsOf(offer)));
}

/** Buy enough sealed packs to meet the request, even if the last is only partly needed. */
export function forQuantity(offer: PackPrice, request: { cases?: number; bottles?: number }) {
  const each = perPack(offer);
  const packs = request.cases ?? (request.bottles && each && offer.pack !== 'cans' ? Math.ceil(request.bottles / each) : 0);
  return packs ? purchase(offer, packs) : null;
}
