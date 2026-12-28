import { WaterScene } from '../water-scene/water-scene';
import { RouterLink } from '@angular/router';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { injectOpenDossier } from '../core/open-dossier';
import type { Catalog, Offer, Store } from '../domain/catalog.ts';
import { convert, formatCad, IN_UNIT, unitPrices } from '../domain/conversion';
import { directionsUrls } from '../domain/directions';
import { BRAND_CHOICES } from '../domain/filters';
import { scoreAll } from '../domain/il-sorso';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { lastBest, selectHero } from '../domain/hero';
import { listOffers, offerCents, type Listed } from '../domain/leaderboard';
import { LABELS, longDate, shortDate, storeName, WATER_NAMES } from '../offer-row/offer-view';
import { torontoDate } from '../domain/offer-status';
import { CompareButton } from '../compare-button/compare-button';
import { Countdown } from '../countdown/countdown';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

const placed = (store: Store) => {
  const { name, branch } = storeName(store);
  return branch ? `${name}, ${branch}` : name;
};

/** Brand, water, pack and whose name is on it. */
const badges = (offer: Offer): string[] => [...new Set([BRAND_CHOICES[offer.brand], WATER_NAMES[offer.water], LABELS[offer.label]])];

const dollars = (amount: number) => formatCad({ num: BigInt(Math.round(amount * 100)), den: 1n });

const together = new Intl.ListFormat('en-CA', { style: 'long', type: 'conjunction' });

import { SaveButton } from '../save-button/save-button';
import { ProofButton } from '../proof-button/proof-button';
/** The Best Buy of the Week: the lowest still water on a flyer today, or plainly that there is none (L2-001). */
@Component({
  selector: 'app-hero',
  imports: [WaterScene, ProofButton, ScoreDialog, RouterLink, SaveButton, CompareButton, Countdown],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly catalog = input.required<Catalog>();
  /** The panel with no deal asks the page for the lapsed offers, or for the calculator. */
  readonly revealLapsed = output<void>();
  readonly comparePrices = output<void>();
  readonly checkSticker = output<void>();

  protected readonly openDossier = injectOpenDossier();

  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.time.asOf()));
  private readonly selection = computed(() => selectHero(this.listed()));

  protected readonly scoreId = signal<string | null>(null);
  protected readonly score = computed(() => {
    const entry = this.selection()?.hero;
    if (!entry) return null;
    const score = scoreAll(this.listed()).get(entry.offer.id);
    return score ? { entry, score } : null;
  });

  private price(entry: Listed) {
    return unitPrices(entry.offer)![IN_UNIT[this.units.unit()]];
  }

  protected readonly deal = computed(() => {
    const selection = this.selection();
    if (!selection) return null;
    const { hero, alsoAt, saving, count, shelfPrices } = selection;
    const { offer, store } = hero;
    const name = storeName(store).name;
    const verified = torontoDate(Date.parse(offer.verifiedAt));
    const unit = this.units.unit();
    const first = shelfPrices[0];
    const lower = first && offerCents(first.offer)! < offerCents(offer)! ? {
      store: first.store.chain,
      price: dollars(first.offer.price),
      pack: first.offer.advertisedUnit === offer.advertisedUnit ? '' : ' for ' + first.offer.advertisedUnit,
    } : null;
    const usual = saving && convert(saving.median);
    const quantity = offer.pack === 'small_bottles' && /^([1-9]\d*) × 500 mL$/.exec(offer.advertisedUnit);
    const count500 = quantity ? Number(quantity[1]) : 0;
    const bottles = count500 && offer.volumeMl?.min === count500 * 500 && offer.volumeMl.max === count500 * 500
      ? count500 : null;
    const equivalent = unit === 'case' ? 'L' : unit;
    const others = [...new Set(alsoAt.filter((e) => e.store.id !== hero.store.id).map((e) => e.store.chain))];
    return {
      id: offer.id,
      storeId: store.id,
      price: this.price(hero),
      per: UNIT_NAMES[unit].per,
      unit,
      perLitre: unit === 'L' ? null : unitPrices(offer)!.perLitre,
      store: placed(store),
      name,
      alsoAt: others.length ? together.format(others) : null,
      saving: saving && usual && {
        percent: saving.percent, count,
        median: `${usual.perCase} for 24 × 500 mL (${usual[IN_UNIT[equivalent]]}${UNIT_NAMES[equivalent].slash})`,
      },
      lower,
      shelves: shelfPrices.map(({ offer, store }) => ({
        id: offer.id, storeId: store.id, store: storeName(store).name,
        phone: store.phone, digits: typeof store.phone === 'string' ? store.phone.replace(/\D/g, '') : '',
        price: dollars(offer.price), what: offer.advertisedUnit,
        caveat: offer.caveat, condition: offer.memberCondition,
        verified: shortDate(torontoDate(Date.parse(offer.verifiedAt))),
        sourceUrl: offer.sourceUrl, subject: `${offer.productName} at ${storeName(store).name}`,
      })),
      packPrice: dollars(offer.price),
      bottles,
      product: offer.productName,
      badges: badges(offer),
      drive: `${store.driveMin.min}–${store.driveMin.max} min drive (estimate)`,
      bottle: `${unitPrices(offer)!.perBottle} each`,
      advertised: `${dollars(offer.price)} for ${offer.advertisedUnit}`,
      condition: offer.memberCondition ?? null,
      end: offer.window?.to ?? null,
      expiresAt: hero.status.expiresAt,
      lastDay: hero.status.kind === 'endsToday',
      checkedAt: Date.parse(offer.verifiedAt),
      directions: directionsUrls(store.address),
      verified: shortDate(verified),
      verifiedOn: longDate(verified),
      sourceUrl: offer.sourceUrl,
    };
  });

  protected readonly lapsed = computed(() => {
    if (this.selection()) return null;
    const { metadata } = this.catalog();
    const last = lastBest(this.catalog(), this.listed());
    if (!last) return { verified: longDate(metadata.verifiedDate), last: null };
    const { offer, store, status } = last;
    const name = storeName(store).name;
    return {
      verified: longDate(metadata.verifiedDate),
      last: {
        day: shortDate(metadata.verifiedDate),
        price: this.price(last),
        per: UNIT_NAMES[this.units.unit()].per,
        store: placed(store),
        name,
        id: offer.id,
        product: offer.productName,
        condition: offer.memberCondition ?? null,
        verifiedOn: longDate(torontoDate(Date.parse(offer.verifiedAt))),
        lapse: status.kind === 'expired' ? `Expired ${shortDate(offer.window!.to)}` : 'Stale price',
        what: offer.advertisedUnit,
        sourceUrl: offer.sourceUrl,
        directions: directionsUrls(store.address).google,
      },
    };
  });
}
