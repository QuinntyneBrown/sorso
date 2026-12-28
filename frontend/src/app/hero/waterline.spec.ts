import { surface, waterline } from './waterline';

// Traces to: L2-002.2 (part), L2-051.1 (part), L2-050.2 (part)
it('places the desktop price through the waterline at the mock dimensions', () => {
  const scene = waterline(1280, 900);
  expect(scene.level).toBe(441);
  expect(scene.size).toBe(384);
  expect(scene.left).toBeCloseTo(52.48);
  expect(scene.baseline).toBeCloseTo(556.2);
  expect(scene.unitY).toBeCloseTo(624.6);
  expect(scene.bottleX).toBeCloseTo(1124.48);
  expect(scene.bottleHeight).toBe(648);
  expect(scene.bend).toContain('scale(1.035 0.94)');
});

// Traces to: L2-002.3 (part), L2-051.1 (part)
it('moves the bottle above the phone price and the unit beside the landscape price', () => {
  const phone = waterline(360, 575);
  expect(phone.phone).toBe(true);
  expect(phone.level).toBeCloseTo(202.6);
  expect(phone.bottleY).toBeLessThan(phone.level);
  const side = waterline(640, 360);
  expect(side.short).toBe(true);
  expect(side.unitX).toBeGreaterThan(side.left + 2 * side.size);
  expect(side.unitY).toBe(side.baseline);
  expect(waterline(767, 680).phone).toBe(true);
  expect(waterline(768, 680).phone).toBe(false);
  expect(waterline(1024, 500).short).toBe(true);
  expect(waterline(1024, 501).short).toBe(false);
});

// Traces to: L2-050.2 (part)
it('traces one continuous crest across the width for both clips', () => {
  const crest = surface(1280, 441);
  expect(crest.startsWith('M0 448.5Q')).toBe(true);
  expect(crest).toMatch(/L1280 \d+\.\d$/);
  expect(crest.match(/Q/g)).toHaveLength(94);
});
