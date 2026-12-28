import { Component, ElementRef, afterRenderEffect, computed, inject, viewChild } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import type { Offer } from '../domain/catalog.ts';
import { formatCad, unitPrices } from '../domain/conversion';
import { isShelfPrice, listOffers, type Listed } from '../domain/leaderboard';
import { torontoDate } from '../domain/offer-status';
import { litres, longDate, offerView, shortDate } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';
import { PriceSourceStore } from './price-source-store';

const cents = (dollars: number) => formatCad({ num: BigInt(Math.round(dollars * 100)), den: 1n });

/** When the price applies, as the stamp on the ticket says it. */
function stamp({ offer, status }: Listed, checked: string): { when: string; rule: string; lapsed: boolean } {
  const { window } = offer;
  if (status.kind === 'stale') {
    return { when: `Stale, checked ${longDate(checked)}`, rule: 'Do not expect this price without asking.', lapsed: true };
  }
  if (!window) return { when: `Shelf price, checked ${shortDate(checked)}`, rule: 'No flyer end date. Stale after 7 days.', lapsed: false };
  if (status.kind === 'expired') return { when: `Expired ${shortDate(window.to)}`, rule: 'Do not expect this price.', lapsed: true };
  if (status.kind === 'upcoming') return { when: `Starts ${shortDate(window.from)}`, rule: 'Flyer price, not yet on sale.', lapsed: false };
  const when = status.kind === 'endsToday' ? `Ends tonight, ${shortDate(window.to)}` : `Ends ${shortDate(window.to)}`;
  return { when, rule: 'Flyer price, good to midnight Toronto time', lapsed: false };
}

/** The advertised price worked through to $/L. */
const arithmetic = (offer: Offer, perLitre: string) => `${cents(offer.price)} ÷ ${litres(offer.volumeMl!.min)} = ${perLitre} per L`;

/** Where one price came from: what was advertised, the arithmetic and when it was checked (L2-029). */
@Component({
  selector: 'app-price-source',
  templateUrl: './price-source.html',
  styleUrl: './price-source.scss',
})
export class PriceSource {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  protected readonly source = inject(PriceSourceStore);

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly view = computed(() => {
    const state = this.repository.state();
    if (state.kind !== 'ready') return null;
    const listed = listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()).find((entry) => entry.offer.id === this.source.offerId());
    if (!listed) return null;
    const { offer, status } = listed;
    const unit = this.units.unit();
    const view = offerView(listed, unit);
    const checked = torontoDate(Date.parse(offer.verifiedAt));
    const flyer = !isShelfPrice(offer);
    return {
      product: offer.productName,
      store: view.store,
      shelf: isShelfPrice(offer),
      stamp: stamp(listed, checked),
      sticker: cents(offer.price),
      advertisedUnit: offer.advertisedUnit,
      advertisedHeading: flyer ? 'Advertised on the flyer' : 'Listed online for the chain',
      advertised: view.advertised.replace(/^(Advertised|Listed) /, ''),
      notes: [offer.caveat, offer.memberCondition].filter((note): note is string => !!note),
      extra: [view.packRange].filter((line): line is string => !!line),
      arithmetic: view.sized ? arithmetic(offer, unitPrices(offer)!.perLitre) : 'None. The listing gives no pack size, and we do not guess it.',
      checked: longDate(checked),
      age: status.ageDays > 7 ? `${status.ageDays} days ago` : null,
      site: offer.sourceUrl ? new URL(offer.sourceUrl).hostname.replace(/^www\./, '') : null,
      sourceUrl: offer.sourceUrl,
      sourceLabel: `Open the source for ${offer.productName} at ${view.store}`,
    };
  });

  constructor() {
    afterRenderEffect(() => {
      if (!this.source.offerId()) return;
      const dialog = this.dialog()?.nativeElement;
      if (dialog && !dialog.open) dialog.showModal();
    });
  }

  /** Handle Escape and the button together. Never let a queued close event dismiss a newer proof. */
  protected close(): void {
    this.dialog()?.nativeElement.close();
    this.source.close();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    const dialog = this.dialog()?.nativeElement;
    if (!dialog || event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) this.close();
  }
}
