import { Component, computed, input } from '@angular/core';
import type { stickerWater } from '../domain/one-dollar';

type Level = ReturnType<typeof stickerWater>;

@Component({
  selector: 'app-calculator-tank',
  styleUrl: './calculator-tank.scss',
  templateUrl: './calculator-tank.html',
})
export class CalculatorTank {
  readonly price = input.required<string>();
  readonly level = input.required<Level>();
  readonly benchmark = input.required<Level | null>();
  protected readonly fit = computed(() => 5 / Math.max(5, this.price().length));
}
