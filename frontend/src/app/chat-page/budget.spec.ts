import { budgetIn } from './budget';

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
