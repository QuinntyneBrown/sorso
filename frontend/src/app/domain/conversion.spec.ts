import { pricePerLitre, unitPrices } from './conversion';

for (const [price, min, max, perLitre, perBottle, perCase] of [
  [3.29, 12000, 12000, '$0.27', '$0.14', '$3.29'],
  [5.49, 6000, 6000, '$0.92', '$0.46', '$10.98'],
  [5.75, 4260, 4260, '$1.35', '$0.67', '$16.20'],
  [7.50, 2640, 3000, '$2.84', '$1.42', '$34.09'],
  [5.39, 20000, 20000, '$0.27', '$0.13', '$3.23'],
] as const) {
  // Traces to: L2-009.1
  it('converts $' + price + ' from the smallest listed volume before rounding each output', () => {
    expect(unitPrices({ price, basis: 'pack', volumeMl: { min, max } })).toEqual({ perLitre, perBottle, perCase });
  });
}

// Traces to: L2-009.2
it('rounds half a cent up for a litre without reusing the rounded figure', () => {
  expect(unitPrices({ price: 0.25, basis: 'pack', volumeMl: { min: 2000, max: 2000 } }))
    .toEqual({ perLitre: '$0.13', perBottle: '$0.06', perCase: '$1.50' });
});

// Traces to: L2-009.3
it('returns no per-litre fraction or display units when the pack is unsized', () => {
  const offer = { price: 6.99, basis: 'unsized', volumeMl: null } as const;
  expect(pricePerLitre(offer)).toBeNull();
  expect(unitPrices(offer)).toBeNull();
});
