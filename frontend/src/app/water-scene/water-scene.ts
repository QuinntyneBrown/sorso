import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { surface, waterline } from '../hero/waterline';

// One opening per document, including when the shopper returns from another page.
let opened = false;

@Component({
  selector: 'app-water-scene',
  templateUrl: './water-scene.html',
  styleUrl: './water-scene.scss',
  host: { '(window:resize)': 'resize()' },
})
export class WaterScene {
  readonly price = input.required<string>();
  readonly describedBy = input<string | null>(null);
  private readonly viewport = signal(this.measure());

  private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)');
  private readonly motion = signal<{ t: number; at: number | null } | null>(null);
  private frame = 0;

  constructor() {
    const stop = () => {
      cancelAnimationFrame(this.frame);
      this.motion.set(null);
    };
    this.reduced.addEventListener('change', stop);
    inject(DestroyRef).onDestroy(() => {
      this.reduced.removeEventListener('change', stop);
      stop();
    });
    if (!opened && !this.reduced.matches) this.animate(null);
    opened = true;
  }

  protected disturb(event: PointerEvent): void {
    if (this.reduced.matches || (event.type === 'pointermove' && this.motion())) return;
    const bounds = (event.currentTarget as SVGSVGElement).getBoundingClientRect();
    const scene = this.scene();
    if (Math.abs(event.clientY - bounds.top - scene.level + scene.top) < 50) {
      this.animate((event.clientX - bounds.left) / bounds.width);
    }
  }

  private animate(at: number | null): void {
    cancelAnimationFrame(this.frame);
    const start = performance.now();
    const draw = () => {
      const t = (performance.now() - start) / 1500;
      if (t >= 1) {
        this.motion.set(null);
        return;
      }
      this.motion.set({ t, at });
      this.frame = requestAnimationFrame(draw);
    };
    draw();
  }

  protected readonly scene = computed(() => {
    const { width, height } = this.viewport();
    const frame = waterline(width, height);
    // Leave the title and the unit in normal flow, outside the drawing.
    const top = frame.short ? 84 : frame.phone ? 116 : 144;
    const size = frame.size * Math.min(1, 5 / this.price().length);
    const baseline = frame.level + size * 0.3;
    const bottom = baseline + size * 0.12;
    const motion = this.motion();
    const t = motion?.t ?? 1;
    // The rise passes the resting height slightly before settling. A touch sends two waves out.
    const drop = motion?.at === null ? size * 0.26 * (1 - t) ** 2 * (1 - 2.1 * t) : 0;
    const ripple = (x: number) => {
      if (motion?.at == null) return 0;
      const distance = Math.abs(x - motion.at) * width / 96 - t * 5;
      return 14 * (1 - t) ** 2 * Math.cos(distance * 3) * Math.exp(-(distance ** 2));
    };
    const line = surface(width, frame.level + drop, motion ? ripple : undefined);
    const lift = ripple(frame.bottleX / width) + drop * 0.12;
    // On a wide screen the cap shares the title row. Keep the base above the store details.
    const airTop = frame.phone || frame.short ? top : top - 52;
    const length = Math.min(frame.bottleHeight, bottom - airTop);
    const centre = Math.min(bottom - length / 2, Math.max(airTop + length / 2, frame.bottleY));
    return {
      level: frame.level, bend: frame.bend, phone: frame.phone, left: frame.left, size, top, baseline, line,
      viewBox: `0 ${top} ${width} ${bottom - top}`,
      air: line + 'V-40H0Z',
      water: line + `V${height + 80}H0Z`,
      bottle: `translate(${frame.bottleX} ${centre + lift}) rotate(${frame.tilt + 0.2 * lift}) scale(${length / 600}) translate(-100 -300)`,
    };
  });

  protected resize(): void {
    this.viewport.set(this.measure());
  }

  private measure() {
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    if (width > 520 && height <= 500) return { width, height: Math.max(270, height) };
    return { width, height: width < 768 ? Math.max(540, Math.min(800, height - 65)) : Math.max(600, Math.min(1120, height)) };
  }
}
