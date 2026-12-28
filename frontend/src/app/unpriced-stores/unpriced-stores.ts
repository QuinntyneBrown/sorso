import { Component, computed, input } from '@angular/core';
import { torontoDate } from '../domain/offer-status';
import { injectOpenDossier } from '../core/open-dossier';
import type { Unpriced } from '../domain/leaderboard';
import { longDate, shortDate, storeName } from '../offer-row/offer-view';

const REASON: Record<Unpriced['reason'], (date: string) => string> = {
  none: () => 'No price found',
  expired: (date) => `Last flyer expired ${shortDate(date)}`,
  stale: () => 'Last price is stale',
  upcoming: (date) => `No current price, next flyer starts ${shortDate(date)}`,
};

/** Audited stores with no price to show, and why. No figure appears here (L2-005). */
@Component({
  selector: 'app-unpriced-stores',
  templateUrl: './unpriced-stores.html',
  styleUrl: './unpriced-stores.scss',
})
export class UnpricedStores {
  readonly stores = input.required<Unpriced[]>();

  protected readonly openDossier = injectOpenDossier();

  protected readonly entries = computed(() =>
    this.stores().map((entry) => ({
      id: entry.store.id,
      name: storeName(entry.store).name,
      outside: !entry.store.inMississauga,
      reason: REASON[entry.reason]('date' in entry ? entry.date : ''),
      checked: longDate(entry.reason === 'none' ? entry.store.verifiedDate : torontoDate(Date.parse(entry.offer.verifiedAt))),
      source: entry.reason === 'none' ? entry.store.sourceUrls.find(Boolean) : entry.offer.sourceUrl,
      note: entry.reason === 'none' ? entry.store.auditNote : null,
    })),
  );
}
