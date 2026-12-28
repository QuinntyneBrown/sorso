import { parseCalculatorField } from './calculator-input';

for (const [field, min, max, low, high, rejected, range] of [
  ['price', '0.01', '10000.00', 1n, 1000000n, ['0', '10000.01', '1.001', '1,25'], 'Price: enter 0.01 to 10000.00'],
  ['volume', '1', '100000', 1n, 100000n, ['0.99', '100000.01', '1,5'], 'Volume: enter 1 to 100000 mL'],
  ['count', '1', '100', 1n, 100n, ['0', '101', '1.5', '1.0'], 'Number of bottles: enter a whole number from 1 to 100'],
] as const) {
  // Traces to: L2-011.4, L2-011.1 (part)
  it('includes both limits for ' + field + ' and names the range for invalid values', () => {
    expect(parseCalculatorField(field, min)).toEqual({ value: { num: low, den: 1n } });
    expect(parseCalculatorField(field, max)).toEqual({ value: { num: high, den: 1n } });
    for (const input of [...rejected, '0', '-1', 'x', '1.2.3']) {
      expect(parseCalculatorField(field, input)).toEqual({ error: expect.stringContaining(range) });
    }
  });
}

// Traces to: L2-011.1 (part), L2-009.1 (part)
it('keeps exact decimal amounts after trimming a leading currency sign and spaces', () => {
  expect(parseCalculatorField('price', '  $5.75 ')).toEqual({ value: { num: 575n, den: 1n } });
  expect(parseCalculatorField('volume', ' 355.5 ')).toEqual({ value: { num: 3555n, den: 10n } });
});
