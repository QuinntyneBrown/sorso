// Worked examples taken from the catalog, never typed in by hand.
import type { Catalog, Offer } from '../domain/catalog.ts';
import { isCurrent, offerStatus, torontoDate } from '../domain/offer-status.ts';
import { longDate, storeName } from '../offer-row/offer-view';

export interface Preset {
  id: string;
  label: string;
  price: string;
  ml: string;
  source: string;
  sourceUrl: string | null;
  sourceLabel: string;
}

/** The dearest and the cheapest-looking current packs: the sticker is where water misleads. */
export function calculatorPresets(catalog: Catalog, now: number): Preset[] {
  const stores = new Map(catalog.stores.map((store) => [store.id, storeName(store).name]));
  const packs = catalog.offers
    .filter((o) => o.basis === 'pack' && o.verification === 'flyer_listing' && o.volumeMl!.min === o.volumeMl!.max && isCurrent(offerStatus(o, now)))
    .sort((a, b) => a.price - b.price || a.id.localeCompare(b.id));
  const chosen = [...new Set([packs[0], packs.at(-1)])].filter((offer): offer is Offer => !!offer);
  return chosen.map((offer) => {
    const store = stores.get(offer.storeId)!;
    return {
      id: offer.id,
      label: `${store} ${offer.advertisedUnit}`,
      price: offer.price.toFixed(2),
      ml: String(offer.volumeMl!.min),
      source: `Example from ${store}, checked on ${longDate(torontoDate(Date.parse(offer.verifiedAt)))}.${offer.memberCondition ? ` Condition: ${offer.memberCondition}.` : ''}`,
      sourceUrl: offer.sourceUrl,
      sourceLabel: `Source for ${offer.productName} at ${store}`,
    };
  });
}
