/** Milliseconds from the row becoming visible to the start of each drop. */
export function dropSchedule(count: number): number[] {
  const first = 500;
  const gap = 340;
  const landing = 700; // --duration-water
  if (first + (count - 1) * gap + landing > 5000) return [];
  return Array.from({ length: count }, (_, index) => first + index * gap);
}
