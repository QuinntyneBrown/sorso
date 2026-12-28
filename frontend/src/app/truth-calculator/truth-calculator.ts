import { CalculatorTank } from '../calculator-tank/calculator-tank';
import { stickerScale, stickerWater } from '../domain/one-dollar';
import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { parseCalculatorField, type FieldKind } from '../domain/calculator-input';
import { calculate, compareToHero, typedPerLitre, type CalcBasis } from '../domain/calculator';
import type { Catalog } from '../domain/catalog.ts';
import { formatCad, pricePerLitre, unitPrices, type Rational } from '../domain/conversion';
import { selectHero, shelfAlternatives } from '../domain/hero';
import { ShelfNotes } from '../shelf-notes/shelf-notes';
import { listOffers } from '../domain/leaderboard';
import { storeName } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { calculatorPresets, type Preset } from './calculator-presets';

const EMPTY = { price: '', basis: 'bottles' as string, count: '', ml: '' };
type Name = 'price' | 'count' | 'ml';
const KINDS: Record<Name, FieldKind> = { price: 'price', count: 'count', ml: 'volume' };

/** Any shelf price, turned into true cost as it is typed. Nothing typed here is stored or sent. */
@Component({
  selector: 'app-truth-calculator',
  imports: [CalculatorTank, FormField, NgTemplateOutlet, ShelfNotes],
  templateUrl: './truth-calculator.html',
  styleUrl: './truth-calculator.scss',
})
export class TruthCalculator {
  readonly catalog = input.required<Catalog>();

  private readonly price = viewChild.required<ElementRef<HTMLInputElement>>('price');

  private readonly time = inject(TimeStore);
  private readonly model = signal({ ...EMPTY, count: '24', ml: '500' });
  protected readonly fields = form(this.model);

  protected readonly presets = computed(() => calculatorPresets(this.catalog(), this.time.asOf()));

  private readonly listed = computed(() => {
    const { offers, stores } = this.catalog();
    return listOffers(offers, stores, this.time.asOf());
  });

  private readonly scale = computed(() => stickerScale(this.listed()));
  private readonly hero = computed(() => {
    const deal = selectHero(this.listed())?.hero;
    if (!deal) return null;
    return { shelves: shelfAlternatives(this.listed(), [deal.offer.id]), perLitre: pricePerLitre(deal.offer)!, shown: unitPrices(deal.offer)!.perCase, store: storeName(deal.store).name, condition: deal.offer.memberCondition ?? null };
  });

  protected readonly basis = computed(() => this.model().basis as CalcBasis);

  private readonly parsed = computed(() => {
    const values = this.model();
    const parse = (name: Name) => (name !== 'count' || this.basis() === 'bottles' ? parseCalculatorField(KINDS[name], values[name]) : null);
    return { price: parse('price'), count: parse('count'), ml: parse('ml') };
  });

  /** A message appears once its field has been typed in or left, never on a form nobody has touched. */
  protected readonly errors = computed(() => {
    const parsed = this.parsed();
    const message = (name: Name) => {
      const state = this.fields[name]();
      const field = parsed[name];
      return field && 'error' in field && (state.touched() || state.dirty()) ? field.error : null;
    };
    return { price: message('price'), count: message('count'), ml: message('ml') };
  });

  protected readonly result = computed(() => {
    const parsed = this.parsed();
    if (Object.values(parsed).some((field) => field && 'error' in field)) return null;
    const value = (name: Name) => (parsed[name] as { value: Rational } | null)?.value;
    const input = { cents: value('price')!, basis: this.basis(), ml: value('ml')!, count: value('count') };
    const hero = this.hero();
    const { ml, count } = this.model();
    const shown = formatCad(input.cents);
    return {
      ...calculate(input),
      level: stickerWater(typedPerLitre(input), this.scale()),
      benchmark: hero && stickerWater(hero.perLitre, this.scale()),
      working: this.basis() === 'bottles' ? `${shown} ÷ (${count.trim()} × ${ml.trim()} mL) × 1000` : `${shown} ÷ ${ml.trim()} mL × 1000`,
      versus: hero && { ...compareToHero(typedPerLitre(input), hero.perLitre), shown: hero.shown, store: hero.store, shelves: hero.shelves, condition: hero.condition },
    };
  });

  /** What stands in the result's place. */
  protected readonly waiting = computed(() => {
    if (Object.values(this.errors()).some(Boolean)) return 'Fix the marked field to see a result.';
    const { price, count, ml } = this.model();
    if (!price) return 'Enter a price.';
    if (this.basis() === 'bottles' && !count) return 'Enter the number of bottles or cans.';
    if (!ml) return this.basis() === 'bottles' ? 'Enter the size of each one.' : 'Enter the total volume.';
    return 'Finish the form to see a result.';
  });

  protected readonly selectedExample = signal<string | null>(null);

  /** Re-typing a price is not evidence of which listing the shopper read. */
  protected readonly example = computed(() => {
    const { price, basis, ml } = this.model();
    return this.presets().find((p) => p.id === this.selectedExample() && p.price === price && basis === 'pack' && p.ml === ml) ?? null;
  });

  /** Brought here from the hero to check a price off a shelf label. */
  focusPrice(): void {
    this.price().nativeElement.focus();
  }

  protected switchBasis(): void {
    this.selectedExample.set(null);
    this.fields.basis().value.set(this.basis() === 'bottles' ? 'pack' : 'bottles');
  }

  protected use(preset: Preset): void {
    this.fields().reset();
    this.selectedExample.set(preset.id);
    this.model.set({ price: preset.price, basis: 'pack', count: '', ml: preset.ml });
  }

  protected reset(): void {
    this.fields().reset();
    this.selectedExample.set(null);
    this.model.set({ ...EMPTY });
    this.focusPrice();
  }
}
