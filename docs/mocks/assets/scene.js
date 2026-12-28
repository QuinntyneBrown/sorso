/* The price at the waterline (Best Buy of the Week, and the 404 page).
   The scene is drawn twice, above the surface and below it, where the water bends it. Its layout depends on the window,
   so this file sets the positions on load and on resize. The mock shows the water at rest: in the product it rises once
   on the first visit and answers the pointer, and stays still under reduced motion (L2-049). */
(function () {
  const N = 96;
  const rest = (i) => 9 * Math.sin((i / N) * Math.PI * 3.1 + 0.5) + 3.5 * Math.sin((i / N) * Math.PI * 8 + 2);

  function surface(w, base) {
    const x = (i) => (i / (N - 1)) * w;
    const y = (i) => base + rest(i);
    let d = `M0 ${y(0).toFixed(1)}`;
    for (let i = 1; i < N - 1; i += 1) d += `Q${x(i).toFixed(1)} ${y(i).toFixed(1)} ${((x(i) + x(i + 1)) / 2).toFixed(1)} ${((y(i) + y(i + 1)) / 2).toFixed(1)}`;
    return `${d}L${w} ${y(N - 1).toFixed(1)}`;
  }

  function layout(svg, w, h) {
    // A phone on its side gets one row. A phone gives the price the full width, with the bottle in the air above it.
    const short = w > 520 && h <= 500;
    const phone = w < 768 && !short;
    const narrow = w < 1024;
    const across = Math.min(w * 0.2, Math.max(60, (h - 226) / 0.7));
    const level = short ? 104 + across * 0.4 : phone ? Math.max(192, h - 322 - w * 0.14) : h * (h < 780 ? 0.44 : 0.49);
    const size = short ? across : phone ? Math.min(w * 0.365, (h - 300) * 0.41) : Math.min(w * (narrow ? 0.275 : 0.3), h * 0.47, h < 700 ? (level - 135) * 1.7 : Infinity);
    const left = phone ? (w > 520 ? w * 0.045 : 14) : Math.max(Math.min(Math.max(w * 0.05, 20), 96), (w - 1360) / 2) - size * 0.03;
    const baseline = level + size * 0.3;
    const long = short ? Math.min(h * 0.6, 240) : phone ? Math.max(116, Math.min(w * 1.15, level - 138 + size * 0.5)) : narrow ? Math.min(h * 0.6, w * 0.68) : h * 0.72;
    const bx = short ? Math.min(w * 0.86, left + size * 2.95 + long * 0.3 + 40) : phone ? w * 0.7 : narrow ? left + size * 2.43 + long * 0.21 : Math.min(w - long * 0.24, left + size * 2.5 + long * 0.26);
    const tilt = phone ? 14 : narrow ? 7 : 15;
    const bend = phone ? 7 : 16;
    const line = surface(w, level);
    const n = (v) => +v.toFixed(2);
    const part = (name) => svg.querySelectorAll(`[data-scene="${name}"]`);
    const set = (name, values) => part(name).forEach((el) => Object.entries(values).forEach(([k, v]) => el.setAttribute(k, v)));

    set('air', { d: `${line}V-40H0Z` });
    set('sea', { d: `${line}V${h + 80}H0Z` });
    set('crest', { d: line });
    set('bottle', { transform: `translate(${n(bx)} ${n(level + (phone ? size * 0.5 - long / 2 : 6))}) rotate(${tilt}) scale(${n(long / 600)}) translate(-100 -300)` });
    set('digits', { x: n(left), y: n(baseline), 'font-size': n(size), 'stroke-width': n(size * 0.035) });
    set('bend', { transform: `translate(${bend} ${n(level)}) scale(1.035 0.94) translate(${n(-bend * 0.6)} ${n(-level)})` });
    // On a phone the price runs over the bottle, so the water dims the bottle and leaves the figures clear.
    set('dim', { opacity: phone ? 0.3 : 0.72 });
    set('unit', { x: n(left + size * (short ? 2.5 : 0.03)), y: n(short ? baseline : baseline + size * 0.1 + 30), display: phone ? 'none' : 'inline' });
  }

  window.sorsoScene = layout;
  const fit = () => document.querySelectorAll('[data-hero-scene]').forEach((svg) => {
    const box = svg.getBoundingClientRect();
    if (box.width) layout(svg, Math.round(box.width), Math.round(box.height));
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fit);
  else fit();
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
})();
