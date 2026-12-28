import { budgetIn, withinBudget } from './budget';

// Traces to: L2-061.7 (part)
describe('a spending limit in chat', () => {
  it.each([
    ['What can I get for $6.58 within 5 km?', 658],
    ['I have $10 for water', 1000],
    ['How many bottles for 5.5 dollars?', 550],
    ['My budget is $0.29.', 29],
    ['24 bottles within 2 km', undefined],
    ['Is $4 for 24 bottles a good deal?', undefined],
    ['Can I buy 50 bottles for $7?', 700],
    ['With $6.5 and 5 km to drive', 650],
    ['Under $2,50', 'invalid'],
    ['My budget is -$4', 'invalid'],
    ['Can I spend $0?', 'invalid'],
    ['I have $2.001', 'invalid'],
    ['What can I buy for $4 or $5?', 'invalid'],
    ['My budget is $', 'invalid'],
  ])('%s', (text, expected) => expect(budgetIn(text)).toBe(expected));
});

const selection = {
  basis: 'pack', price: 3.29, pack: 'small_bottles',
  advertisedUnit: '24 × 500 mL', volumeMl: { min: 12000, max: 12000 },
} as const;

// Traces to: L2-061.7 (part), L2-035.1 (part)
describe('whole packs inside the limit', () => {
  it.each([
    [328, 0, 0, 0n], [329, 1, 24, 329n], [657, 1, 24, 329n], [658, 2, 48, 658n], [1000, 3, 72, 987n],
  ] as const)('spends up to %i cents', (cents, packs, units, total) => {
    expect(withinBudget(selection, cents)).toEqual({ packs, units, total, unit: 'bottle' });
  });

  it('distinguishes cans, a single bottle and ambiguous listings', () => {
    expect(withinBudget({ ...selection, pack: 'cans', price: 5.75,
      advertisedUnit: '12 × 355 mL cans', volumeMl: { min: 4260, max: 4260 } }, 1150))
      .toEqual({ packs: 2, units: 24, unit: 'can', total: 1150n });
    expect(withinBudget({ ...selection, pack: 'large_bottles', price: 1.25,
      advertisedUnit: '1 L bottle', volumeMl: { min: 1000, max: 1000 } }, 250).units).toBe(2);
    expect(withinBudget({ ...selection, advertisedUnit: '6 × 500 mL or 8 × 330 mL',
      volumeMl: { min: 2640, max: 3000 } }, 329).units).toBeNull();
    expect(withinBudget({ ...selection, basis: 'unsized', volumeMl: null }, 329).units).toBeNull();
  });
});
