// Which offers are on the board, and in what order (L2-005, L2-006, L2-017).
import type { Offer, Store } from './catalog.ts';
import { caseCents, pricePerLitre } from './conversion.ts';
import { isCurrent, offerStatus, torontoDate, type OfferStatus } from './offer-status.ts';

export interface Listed { offer: Offer; store: Store; status: OfferStatus }
export interface Ranked extends Listed { rank: number }
export interface Board { ranked: Ranked[]; unranked: Listed[]; lapsed: Listed[]; upcoming: Listed[] }

/** A shelf price seen for the chain rather than this store: it is listed, to be confirmed, but never ranked. */
export const isShelfPrice = (offer: Offer) => offer.verification === 'chain_shelf_price';

const known = new WeakMap<Offer, bigint | null>();

/** Worked out once per offer: sorting and ranking ask for it over and over. */
export const offerCents = (offer: Offer) => {
  let cents = known.get(offer);
  if (cents === undefined) {
    const perLitre = pricePerLitre(offer);
    known.set(offer, (cents = perLitre ? caseCents(perLitre) : null));
  }
  return cents;
};

/** Nearest first, then by id, so the order never depends on the catalog's. */
const byDistance = (a: Listed, b: Listed) => a.store.drivingKm - b.store.drivingKm || a.offer.id.localeCompare(b.offer.id);

/** Cheapest first; offers without a volume go last. */
function byCents(a: Listed, b: Listed) {
  const x = offerCents(a.offer);
  const y = offerCents(b.offer);
  return x === y ? 0 : x === null ? 1 : y === null ? -1 : x < y ? -1 : 1;
}

const byPrice = (a: Listed, b: Listed) => byCents(a, b) || byDistance(a, b);

/** Every offer with its store and its status at this instant. */
export function listOffers(offers: Offer[], stores: Store[], now: number): Listed[] {
  const byId = new Map(stores.map((store) => [store.id, store]));
  return offers.map((offer) => ({ offer, store: byId.get(offer.storeId)!, status: offerStatus(offer, now) }));
}

type Tied = (a: Listed, b: Listed) => boolean;

const samePrice: Tied = (a, b) => offerCents(a.offer) === offerCents(b.offer);

/** Competition ranking of an ordered list: tied neighbours share a rank and the next one skips. */
function rank(ordered: Listed[], tied: Tied = samePrice): Ranked[] {
  const places: Ranked[] = [];
  ordered.forEach((entry, i) => {
    places.push({ ...entry, rank: i && tied(ordered[i - 1], entry) ? places[i - 1].rank : i + 1 });
  });
  return places;
}

/** A place in a list that stays whole: an offer the filters leave out has no place and no rank. */
export type Placed = Listed & { shown: boolean; rank: number | null };

/** Which offers of an ordered list are shown, the ranks closing up over the rest. Nothing is sorted again. */
export function place(ordered: Listed[], keep: (entry: Listed) => boolean, tied?: Tied): Placed[] {
  const ranks = new Map(rank(ordered.filter(keep), tied).map((entry) => [entry.offer.id, entry.rank]));
  return ordered.map((entry) => ({ ...entry, shown: ranks.has(entry.offer.id), rank: ranks.get(entry.offer.id) ?? null }));
}

export function board(listed: Listed[]): Board {
  const current = listed.filter((entry) => isCurrent(entry.status)).sort(byPrice);
  const rankable = (entry: Listed) => !isShelfPrice(entry.offer) && offerCents(entry.offer) !== null;
  const ranked = rank(current.filter(rankable));
  // Lapsed offers are kept apart and are never ranked (L2-030, L2-033).
  const lapsed = listed.filter((entry) => entry.status.kind === 'expired' || entry.status.kind === 'stale').sort(byPrice);
  // Flyers that have not started are listed only as starting soon (L2-033.6).
  const upcoming = listed.filter((entry) => entry.status.kind === 'upcoming').sort(byPrice);
  return { ranked, unranked: current.filter((entry) => !rankable(entry)), lapsed, upcoming };
}

/** The lowest price current among these offers, flyer or shelf; the flyer price when both ask the same (L2-019.4). */
export const lowestOffer = (listed: Listed[]): Listed | undefined =>
  listed
    .filter((entry) => isCurrent(entry.status))
    .sort((a, b) => byCents(a, b) || Number(isShelfPrice(a.offer)) - Number(isShelfPrice(b.offer)) || byDistance(a, b))[0];

/** Why an audited store has no price: what lapsed last, what starts next, or nothing at all. */
export type Unpriced =
  | { store: Store; reason: 'none' }
  | { store: Store; reason: 'expired' | 'stale' | 'upcoming'; date: string; offer: Offer };

/** Every audited store with no current offer, nearest first. A store is never here and on the board. */
export function unpricedStores(listed: Listed[], stores: Store[]): Unpriced[] {
  const priced = new Set(listed.filter((entry) => isCurrent(entry.status)).map((entry) => entry.store.id));
  return stores
    .filter((store) => !priced.has(store.id))
    .sort((a, b) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id))
    .map((store): Unpriced => {
      // The compiled catalog can change order. On tied dates prefer a sourced listing,
      // then use the board's price and ID order to choose a single reference.
      const own = listed.filter(entry => entry.store.id === store.id)
        .sort((a, b) => Number(!a.offer.sourceUrl) - Number(!b.offer.sourceUrl) || byPrice(a, b));
      const dated = (kind: 'expired' | 'stale' | 'upcoming', dateOf: (offer: Offer) => string) =>
        own.filter(e => e.status.kind === kind)
          .map(({ offer }) => ({ store, offer, reason: kind, date: dateOf(offer) }))
          .sort((a, b) => kind === 'upcoming' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))[0];
      return dated('expired', offer => offer.window!.to)
        ?? dated('stale', offer => torontoDate(Date.parse(offer.verifiedAt)))
        ?? dated('upcoming', offer => offer.window!.from)
        ?? { store, reason: 'none' };
    });
}

/** "26 stores checked: 24 in Mississauga and 2 in Oakville", counted from the catalog. */
export function storeCounts(stores: Store[]): string {
  const cities = new Map<string, number>();
  for (const { city } of stores) cities.set(city, (cities.get(city) ?? 0) + 1);
  const parts = [...cities].sort((a, b) => b[1] - a[1]).map(([city, count]) => `${count} in ${city}`);
  return `${stores.length} stores checked: ${parts.join(' and ')}`;
}
