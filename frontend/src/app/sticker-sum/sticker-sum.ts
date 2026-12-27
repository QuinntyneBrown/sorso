import { Component, computed, signal } from '@angular/core';
import { parseCalculatorField } from '../domain/calculator-input';
import { formatCad, perLitreFrom } from '../domain/conversion';

const PACKS = [
  { label: '24 × 500 mL', ml: 12_000 },
  { label: '28 × 500 mL', ml: 14_000 },
  { label: '40 × 500 mL', ml: 20_000 },
  { label: '12 × 355 mL cans', ml: 4_260 },
  { label: '6 × 1 L', ml: 6_000 },
];

/** With no price list, one typed sticker price is still turned into $/L. It needs no connection. */
@Component({
  selector: 'app-sticker-sum',
  templateUrl: './sticker-sum.html',
  styleUrl: './sticker-sum.scss',
})
export class StickerSum {
  protected readonly packs = PACKS;
  protected readonly price = signal('');
  protected readonly ml = signal(PACKS[0].ml);

  protected readonly result = computed(() => {
    if (!this.price().trim()) return null;
    const parsed = parseCalculatorField('price', this.price());
    return 'error' in parsed ? { error: parsed.error } : { perLitre: formatCad(perLitreFrom(parsed.value, { num: BigInt(this.ml()), den: 1n })) };
  });

  protected readonly error = computed(() => this.result()?.error ?? null);
}
