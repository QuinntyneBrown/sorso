import { dropSchedule } from './drop-schedule';

// Traces to: L2-049.2 (part), L2-062.5 (part)
it('keeps the last bottle landing inside five seconds without speeding up the drops', () => {
  expect(dropSchedule(0)).toEqual([]);
  expect(dropSchedule(4)).toEqual([500, 840, 1180, 1520]);
  expect(dropSchedule(12).at(-1)).toBe(4240);
  expect(dropSchedule(13)).toEqual([]);
  expect(dropSchedule(40)).toEqual([]);
});
