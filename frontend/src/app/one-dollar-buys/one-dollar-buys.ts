import { Component, computed, effect, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import type { Catalog } from '../domain/catalog';
import { formatCad } from '../domain/conversion';
import { listOffers, type Listed } from '../domain/leaderboard';
import { dollarComparison } from '../domain/one-dollar';
import { torontoDate } from '../domain/offer-status';
import { shortDate, storeName } from '../offer-row/offer-view';
import { dropSchedule } from './drop-schedule';
import { TimeStore } from '../time/time-store';

const bottles = (tenths: number) => (tenths / 10).toFixed(1);

function caption({ offer, store }: Listed, tenths: number, words: string) {
  const name = storeName(store).name;
  return {
    offer, name, figure: bottles(tenths), words,
    // For unusually large counts keep the exact text without creating an unbounded grid.
    fills: tenths > 400 ? [] : Array.from({ length: Math.ceil(tenths / 10) }, (_, i) => Math.min(10, tenths - i * 10)),
    price: formatCad({ num: BigInt(Math.round(offer.price * 100)), den: 1n }),
    checked: shortDate(torontoDate(Date.parse(offer.verifiedAt))),
  };
}

@Component({
  selector: 'app-one-dollar-buys',
  styleUrl: './one-dollar-buys.scss',
  templateUrl: './one-dollar-buys.html',
})
export class OneDollarBuys {
  readonly catalog = input.required<Catalog>();
  private readonly time = inject(TimeStore);

  protected readonly comparison = computed(() => {
    const { offers, stores } = this.catalog();
    const pick = dollarComparison(listOffers(offers, stores, this.time.asOf()));
    if (!pick) return null;
    const { best, next, extra } = pick;
    const captions = next
      ? [caption(next.entry, next.tenths, 'and you are done at'), caption(best.entry, extra!, 'more at')]
      : [caption(best.entry, best.tenths, 'at')];
    const sizes = captions.map((line) => line.fills.length);
    return {
      total: bottles(best.tenths), start: next?.tenths ?? best.tenths, extraCount: sizes[1] ?? 0,
      captions, all: sizes.reduce((a, b) => a + b), most: Math.max(...sizes),
    };
  });

  private readonly row = viewChild<ElementRef<HTMLElement>>('row');
  protected readonly landed = signal(0);
  protected readonly shown = computed(() => {
    const deal = this.comparison();
    return deal && this.landed() < deal.extraCount ? bottles(deal.start + this.landed() * 10) : deal?.total;
  });

  constructor() {
    effect((cleanup) => {
      const row = this.row()?.nativeElement;
      const count = this.comparison()?.extraCount;
      if (!row || !count) return;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)');
      const drops = dropSchedule(count);
      if (!drops.length || reduce.matches || !('IntersectionObserver' in window)) {
        this.landed.set(count);
        return;
      }

      this.landed.set(0);
      const timers: number[] = [];
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        drops.forEach((delay, i) => {
          timers.push(window.setTimeout(() => this.landed.set(i + 1), delay));
        });
      }, { threshold: 0.45 });
      const finish = () => {
        observer.disconnect();
        timers.forEach(timer => window.clearTimeout(timer));
        this.landed.set(count);
      };
      observer.observe(row);
      reduce.addEventListener('change', finish);
      cleanup(() => {
        observer.disconnect();
        timers.forEach(timer => window.clearTimeout(timer));
        reduce.removeEventListener('change', finish);
      });
    });
  }
}
