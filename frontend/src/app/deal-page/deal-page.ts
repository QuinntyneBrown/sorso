import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, afterRenderEffect, computed, inject, signal, viewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import type { Offer } from '../domain/catalog.ts';
import { formatCad, unitPrices } from '../domain/conversion';
import { shelfAlternatives } from '../domain/hero';
import { scoreAll } from '../domain/il-sorso';
import { isShelfPrice, listOffers, type Listed } from '../domain/leaderboard';
import { torontoDate } from '../domain/offer-status';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { ManualCopy } from '../manual-copy/manual-copy';
import { longDate, litres, offerView, WATER_NAMES } from '../offer-row/offer-view';
import { UNIT_NAMES } from '../units/unit-names';
import { BRAND_CHOICES } from '../domain/filters';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { buildShareData, type ShareData } from '../share/share-data';
import { pasteable, ShareService } from '../share/share-service';
import { TimeStore } from '../time/time-store';
import { ToastStore } from '../toasts/toast-store';
import { UnitStore } from '../units/unit-store';
import { CompareButton } from '../compare-button/compare-button';
import { SaveButton } from '../save-button/save-button';
import { ShelfNotes } from '../shelf-notes/shelf-notes';
import { ProofButton } from '../proof-button/proof-button';

const cents = (dollars: number) => formatCad({ num: BigInt(Math.round(dollars * 100)), den: 1n });

/** The advertised price worked through to $/L, so the flyer's unit cannot mislead. */
function sum(offer: Offer): string {
  const volume = offer.volumeMl!;
  return `${cents(offer.price)} for ${offer.advertisedUnit} ÷ ${litres(volume.min)}`;
}

/** The window in dates: a shared message may be read on another day than it was sent. */
function validity({ offer, status }: Listed): string {
  const anomaly = isShelfPrice(offer) ? '. Shelf price seen for the chain, confirm in store' : '';
  if (status.kind === 'stale') return `Stale price${anomaly}`;
  const window = offer.window;
  if (!window) return `Shelf price, no end date published${anomaly}`;
  if (status.kind === 'expired') return `Expired ${longDate(window.to)}${anomaly}`;
  if (status.kind === 'upcoming') return `Starts ${longDate(window.from)}${anomaly}`;
  return `Valid ${longDate(window.from)} to ${longDate(window.to)}${anomaly}`;
}

/** One offer on its own card, with its proof and a way to send it (L2-027). */
@Component({
  selector: 'app-deal-page',
  imports: [CompareButton, SaveButton, ShelfNotes, ProofButton, LoadError, LoadingSkeleton, ManualCopy, RouterLink, ScoreDialog],
  templateUrl: './deal-page.html',
  styleUrl: './deal-page.scss',
})
export class DealPage {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly shares = inject(ShareService);
  private readonly toasts = inject(ToastStore);
  private readonly document = inject(DOCUMENT);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });

  private readonly missingOffer = viewChild<ElementRef<HTMLHeadingElement>>('missingOffer');

  constructor() {
    const title = inject(Title);
    afterRenderEffect(() => {
      const heading = this.missingOffer();
      if (heading) {
        title.setTitle('Offer not found · sorso');
        heading.nativeElement.focus();
      }
    });
  }

  protected readonly state = this.repository.state;
  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });

  private readonly listed = computed(() => {
    const state = this.state();
    return state.kind === 'ready' ? listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()) : [];
  });

  /** The address is untrusted: it is only ever compared with the ids we hold (L2-056.2). */
  private readonly entry = computed(() => this.listed().find((entry) => entry.offer.id === this.params().get('id')));
  private readonly score = computed(() => {
    const entry = this.entry();
    return entry && scoreAll(this.listed()).get(entry.offer.id);
  });

  protected readonly alternatives = computed(() => {
    const entry = this.entry();
    return entry ? shelfAlternatives(this.listed(), [entry.offer.id]) : [];
  });

  protected readonly deal = computed(() => {
    const entry = this.entry();
    if (!entry) return null;
    const { offer, store, status } = entry;
    const view = offerView(entry, this.units.unit(), this.score());
    const units = unitPrices(offer);
    const verified = longDate(torontoDate(Date.parse(offer.verifiedAt)));
    return {
      ...view,
      address: store.address,
      status: view.badges[0],
      caveats: view.badges.slice(1),
      brand: BRAND_CHOICES[offer.brand],
      water: WATER_NAMES[offer.water],
      sum: units && { advertised: sum(offer), perLitre: units.perLitre, inCase: units.perCase },
      lapsed:
        status.kind === 'expired'
          ? { title: 'This deal has expired.', text: `It ended on ${longDate(offer.window!.to)}. Do not expect this price.` }
          : status.kind === 'stale'
            ? { title: 'This price is stale.', text: `It was last checked on ${verified}. Confirm it in store.` }
            : status.kind === 'upcoming'
              ? { title: 'This deal has not started.', text: `It starts on ${longDate(offer.window!.from)}.` }
              : null,
      share: {
        product: offer.productName,
        store: view.store,
        price: (view.sized ? `${view.amount}${UNIT_NAMES[this.units.unit()].slash}` : `${view.amount} as sold`) + (view.condition ? ` (${view.condition})` : ''),
        validity: validity(entry),
        verifiedOn: verified,
        sourceUrl: view.sourceUrl,
        caveat: view.caveat,
        shelves: this.alternatives().map(({ entry, matches }) => ({
          ...offerView(entry, 'case'), matches,
        })),
      },
    };
  });

  /** The text to copy by hand, while that is the only way left. */
  protected readonly manual = signal('');
  protected readonly explaining = signal(false);

  protected readonly subject = computed(() => {
    const entry = this.entry();
    return entry ? { entry, score: this.score() } : null;
  });

  private manualTrigger: HTMLElement | null = null;

  protected async send(event: Event, action: 'share' | 'copy'): Promise<void> {
    const trigger = event.currentTarget as HTMLElement;
    const deal = this.deal();
    if (!deal) return;
    // The card's own address, with nothing carried over from how this visitor reached it.
    const url = new URL(`deal/${deal.id}`, this.document.baseURI).href;
    const data: ShareData = buildShareData(deal.share, url);
    const outcome = await this.shares[action](data);
    if (outcome === 'copied') this.toasts.show({ text: 'Copied.', tone: 'good' });
    if (outcome === 'manual') {
      this.manualTrigger = trigger;
      this.manual.set(pasteable(data));
    }
  }

  protected closeManual(): void {
    this.manual.set('');
    this.manualTrigger?.focus();
    this.manualTrigger = null;
  }

  protected closeScore(): void {
    this.explaining.set(false);
    this.host.nativeElement.querySelector<HTMLElement>('.score')?.focus();
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
