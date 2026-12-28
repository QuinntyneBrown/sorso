// What leaves the site when a deal is shared: offer facts and the card address, and nothing else (L2-027.1).
export interface ShareData {
  title: string;
  text: string;
  url: string;
}

export interface SharedOffer {
  product: string;
  store: string;
  /** The price in the chosen unit, with the unit: "$0.27/L". */
  price: string;
  /** In dates, not "tonight": the message may be read on another day. */
  validity: string;
  verifiedOn: string;
  sourceUrl: string | null;
  caveat: string | null;
  shelves: ShelfFact[];
}

interface ShelfFact {
  store: string;
  matches: boolean;
  advertised: string;
  condition: string | null;
  caveat: string | null;
  verifiedOn: string;
  sourceUrl: string | null;
}

export function buildShareData(offer: SharedOffer, url: string): ShareData {
  const title = `${offer.product} at ${offer.store}`;
  const text = [
    `${title}: ${offer.price}. ${offer.validity}. Checked on ${offer.verifiedOn}.`,
    offer.caveat,
    offer.sourceUrl,
    ...offer.shelves.flatMap(shelf => [
      `${shelf.store} ${shelf.matches ? 'may match it' : 'may be lower'}. ${shelf.advertised}.`,
      shelf.condition,
      'Shelf price, confirm in store.',
      shelf.caveat,
      `${shelf.verifiedOn}.`,
      shelf.sourceUrl,
    ]),
  ].filter(Boolean).join(' ');
  return { title, text, url };
}
