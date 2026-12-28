import { calculate } from '../domain/calculator';
import { dealIn } from './typed-deal';

// Traces to: L2-061.15 (part), L2-035.1 (part), L2-010.1 (part)
describe('a typed pack and price', () => {
  it.each([
    'Is $5.39 for 40 × 500 mL a good deal?',
    '40 bottles of 500 ml for $5.39, worth it?',
    'Is $5.39 for 40 x 0.5 L good?',
  ])('uses the calculator inputs from %s', text => {
    const input = dealIn(text);
    if (!input || typeof input === 'string') throw new Error('Missing calculator input');
    expect(calculate(input)).toEqual({ perLitre: '$0.27', perBottle: '$0.13', perCase: '$3.23' });
  });

  it.each([
    ['Is $4 for 24 bottles a good deal?', 'size'],
    ['$4 for 24 × 500', 'size'],
    ['Is $5.39 for 500 mL bottles good?', 'count'],
    ['Is 40 × 500 mL a good deal?', 'price'],
    ['$3,49 for 24 × 500 mL', 'invalid'],
    ['$4 for 0 × 500 mL', 'invalid'],
    ['$4 for 24 × 500 mL or $5 for 12 × 500 mL', 'invalid'],
    ['What can I buy with $5?', undefined],
    ['How much for 3 cases of Eska?', undefined],
    ['How many bottles of Eska for $10?', undefined],
  ])('asks only for information the shopper omitted in %s', (text, expected) => {
    expect(dealIn(text)).toBe(expected);
  });
});
