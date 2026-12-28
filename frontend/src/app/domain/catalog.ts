// The shape of the published catalog (data/catalog.schema.json). Types, closed value lists and shared record checks.
export const BRANDS = ['selection', 'irresistible', 'pcBlueMenu', 'eska', 'aquafina', 'perrier', 'unnamed'] as const;
export const WATERS = ['spring', 'purified', 'sparkling'] as const;
export const PACKS = ['small_bottles', 'large_bottles', 'cans', 'unstated'] as const;

export type Brand = (typeof BRANDS)[number];
export type Water = (typeof WATERS)[number];
export type Pack = (typeof PACKS)[number];
/** Whose name is on it: the grocer's own brand, a national one, or not stated in the listing. */
export type Label = 'store' | 'national' | 'unspecified';
export type Range = { min: number; max: number };

export interface Store {
  id: string; name: string; chain: string; status: 'open' | 'regional_outside_mississauga'; city: string; inMississauga: boolean;
  address: string; phone: string; hours: string | null; holidayNote: string; flyerCycle: string; tips: string;
  coordinates: { lat: number; lon: number }; drivingKm: number; driveMin: Range; transitMin: Range; transitRoute: string;
  walkNote?: string; auditNote: string; sourceUrls: (string | null)[]; verifiedDate: string;
}

export interface Offer {
  id: string; storeId: string; productName: string; brand: Brand; label: Label; water: Water; pack: Pack;
  price: number;
  /** "pack" carries its whole volume; "unsized" is a price whose listing gives no volume. */
  basis: 'pack' | 'unsized';
  advertisedUnit: string; volumeMl: Range | null;
  window: { from: string; to: string } | null;
  /** A flyer price is ranked. A shelf price seen for the chain, not this store, is listed but never ranked. */
  verification: 'flyer_listing' | 'chain_shelf_price';
  verifiedAt: string; sourceUrl: string | null; caveat?: string; memberCondition?: string;
}

/** A chain price needs an explanation of where it was seen (L2-031.3). */
export const hasShelfCaveat = (offer: Pick<Offer, 'verification' | 'caveat'>): boolean =>
  offer.verification !== 'chain_shelf_price' || (typeof offer.caveat === 'string' && offer.caveat.trim().length > 0);

export interface Catalog {
  metadata: { edition: string; schemaVersion: string; verifiedDate: string; verifiedAt: string; currency: 'CAD'; constants: { bottleMl: number; caseMl: number } };
  anchor: { postalCode: string; lat: number; lon: number };
  stores: Store[];
  offers: Offer[];
  notes: { id: string; storeName: string; storeId: string | null; text: string }[];
}
