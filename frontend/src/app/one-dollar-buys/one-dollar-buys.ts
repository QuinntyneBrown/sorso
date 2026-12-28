import { Component, computed, inject, input } from '@angular/core';
import type { Catalog } from '../domain/catalog';
import { formatCad } from '../domain/conversion';
import { listOffers, type Listed } from '../domain/leaderboard';
import { dollarComparison } from '../domain/one-dollar';
import { torontoDate } from '../domain/offer-status';
import { shortDate, storeName } from '../offer-row/offer-view';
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
    return { total: bottles(best.tenths), captions, all: sizes.reduce((a, b) => a + b), most: Math.max(...sizes) };
  });
}
