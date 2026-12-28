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
