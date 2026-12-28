/** Common geometry for the bottle, the two halves of the price and the line between them. */
export function waterline(width: number, height: number) {
  const short = width > 520 && height <= 500;
  const phone = width < 768 && !short;
  const narrow = width < 1024;
  const across = Math.min(width * 0.2, Math.max(60, (height - 226) / 0.7));
  const level = short ? 104 + across * 0.4
    : phone ? Math.max(192, height - 322 - width * 0.14)
    : height * (height < 780 ? 0.44 : 0.49);
  const size = short ? across
    : phone ? Math.min(width * 0.365, Math.max(60, (height - 300) * 0.41))
    : Math.min(width * (narrow ? 0.275 : 0.3), height * 0.47, height < 700 ? (level - 135) * 1.7 : Infinity);
  const gutter = Math.max(Math.min(Math.max(width * 0.05, 20), 96), (width - 1360) / 2);
  const left = phone ? (width > 520 ? width * 0.045 : 14) : gutter - size * 0.03;
  const baseline = level + size * 0.3;

  const bottleHeight = short ? Math.min(height * 0.6, 240)
    : phone ? Math.max(116, Math.min(width * 1.15, level - 138 + size * 0.5))
    : narrow ? Math.min(height * 0.6, width * 0.68) : height * 0.72;
  const bottleX = short ? Math.min(width * 0.86, left + size * 2.95 + bottleHeight * 0.3 + 40)
    : phone ? width * 0.7
    : narrow ? left + size * 2.43 + bottleHeight * 0.21
    : Math.min(width - bottleHeight * 0.24, left + size * 2.5 + bottleHeight * 0.26);
  const bottleY = level + (phone ? size * 0.5 - bottleHeight / 2 : 6);
  const tilt = phone ? 14 : narrow ? 7 : 15;
  const shift = phone ? 7 : 16;
  return {
    width, height, short, phone, level, size, left, baseline, bottleX, bottleY, bottleHeight, tilt,
    unitX: left + size * (short ? 2.5 : 0.03),
    unitY: short ? baseline : baseline + size * 0.1 + 30,
    bend: `translate(${shift} ${level}) scale(1.035 0.94) translate(${-shift * 0.6} ${-level})`,
  };
}

const points = 96;
const rest = Array.from({ length: points }, (_, i) =>
  9 * Math.sin(i / points * Math.PI * 3.1 + 0.5) + 3.5 * Math.sin(i / points * Math.PI * 8 + 2));

/** Quadratic segments meet at the midpoint between adjacent heights. */
export function surface(width: number, level: number, offset?: (fraction: number) => number): string {
  const step = width / (points - 1);
  const y = (index: number) => level + rest[index] + (offset?.(index / (points - 1)) ?? 0);
  let line = `M0 ${y(0).toFixed(1)}`;
  for (let i = 1; i < points - 1; i++) {
    line += `Q${(step * i).toFixed(1)} ${y(i).toFixed(1)} `;
    line += `${(step * (i + 0.5)).toFixed(1)} ${((y(i) + y(i + 1)) / 2).toFixed(1)}`;
  }
  return line + `L${width} ${y(points - 1).toFixed(1)}`;
}
