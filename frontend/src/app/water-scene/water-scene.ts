import { Component, computed, input, signal } from '@angular/core';
import { surface, waterline } from '../hero/waterline';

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

  protected readonly scene = computed(() => {
    const { width, height } = this.viewport();
    const frame = waterline(width, height);
    // Leave the title and the unit in normal flow, outside the drawing.
    const top = frame.short ? 84 : frame.phone ? 116 : 144;
    const size = frame.size * Math.min(1, 5 / this.price().length);
    const baseline = frame.level + size * 0.3;
    const bottom = baseline + size * 0.12;
    const line = surface(width, frame.level);
    // On a wide screen the cap shares the title row. Keep the base above the store details.
    const airTop = frame.phone || frame.short ? top : top - 52;
    const length = Math.min(frame.bottleHeight, bottom - airTop);
    const centre = Math.min(bottom - length / 2, Math.max(airTop + length / 2, frame.bottleY));
    return {
      ...frame, size, baseline, line,
      viewBox: `0 ${top} ${width} ${bottom - top}`,
      air: line + 'V-40H0Z',
      water: line + `V${height + 80}H0Z`,
      bottle: `translate(${frame.bottleX} ${centre}) rotate(${frame.tilt}) scale(${length / 600}) translate(-100 -300)`,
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
