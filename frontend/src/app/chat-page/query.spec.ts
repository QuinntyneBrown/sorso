import { parsePlan, splitExclusions } from './query';

// Traces to: L2-061.7 (part), L2-061.13 (part)
describe('exclusions in chat', () => {
  it.each([
    ['sparkling water, not cans', ['cans'], 'sparkling water,'],
    ['within 5 km without eska or aquafina', ['eska', 'aquafina'], 'within 5 km'],
    ['no sparkling, not cans', ['sparkling', 'cans'], ','],
    ['not purified water', ['purified'], 'water'],
    ['no frills, anything but cans', ['cans'], 'no frills,'],
    ['not cans, not cans', ['cans'], ','],
    ['notable sparkling offers', [], 'notable sparkling offers'],
  ] as const)('keeps positive constraints in %s', (text, exclude, words) => {
    expect(splitExclusions(text)).toEqual({ words, exclude });
  });

  it('checks an optional exclusion list before using a model plan', () => {
    const plan = { intent: 'price', brand: 'keep', pack: 'keep', kind: 'keep', label: 'keep', topic: 'none', maxKm: 0, bottles: 0 };
    const read = (exclude: unknown) => parsePlan(JSON.stringify({ ...plan, exclude }));
    expect(read(undefined)).toEqual({ intent: 'price' });
    expect(read(['cans'])).toEqual({ intent: 'price', exclude: ['cans'] });
    for (const bad of ['cans', [false], ['other'], ['cans', 'cans'], ['constructor']]) {
      expect(() => read(bad)).toThrow('Invalid local plan');
    }
  });
});
