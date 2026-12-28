// The browser's own defence against a bad record (L2-045). The build already validates with the schema;
// this small guard excludes anything unusable before a count or a price is derived from it.
import { BRANDS, PACKS, WATERS, hasShelfCaveat, type Catalog, type Offer, type Store } from '../domain/catalog.ts';
import { priceError } from '../domain/conversion.ts';

export type Parsed = { kind: 'ok'; catalog: Catalog; rejected: string[] } | { kind: 'version' } | { kind: 'invalid' };

/** The major version this build understands. A higher minor version only adds optional fields. */
const MAJOR = '1';

type Json = Record<string, any>;
type Check = (value: any) => boolean;

const text: Check = (v) => typeof v === 'string' && v.length > 0;
const positive: Check = (v) => typeof v === 'number' && v > 0;
const flag: Check = (v) => typeof v === 'boolean';
const record: Check = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const date: Check = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && new Date(`${v}T00:00:00Z`).toJSON()?.startsWith(v) === true;
const instant: Check = (v) => text(v) && !Number.isNaN(Date.parse(v));
const oneOf = (...values: readonly string[]): Check => (v) => values.includes(v);
const orNull = (check: Check): Check => (v) => v === null || check(v);
const range: Check = (v) => record(v) && positive(v.min) && positive(v.max);
const passes = (value: unknown, shape: Record<string, Check>) => record(value) && Object.entries(shape).every(([key, check]) => check((value as Json)[key]));

const STORE: Record<string, Check> = {
  id: text, name: text, status: oneOf('open', 'regional_outside_mississauga'), inMississauga: flag, address: text,
  coordinates: (v) => record(v) && typeof v.lat === 'number' && typeof v.lon === 'number',
  drivingKm: positive, driveMin: range, transitMin: range, sourceUrls: Array.isArray, verifiedDate: date,
};

const OFFER: Record<string, Check> = {
  id: text, storeId: text, productName: text, brand: oneOf(...BRANDS), label: oneOf('store', 'national', 'unspecified'),
  water: oneOf(...WATERS), pack: oneOf(...PACKS), price: positive, basis: oneOf('pack', 'unsized'), advertisedUnit: text,
  volumeMl: orNull(range), window: orNull((v) => record(v) && date(v.from) && date(v.to) && v.from <= v.to),
  verification: oneOf('flyer_listing', 'chain_shelf_price'), verifiedAt: instant,
};

/** The rules that tie one field of an offer to another (L2-031.3, L2-031.4). */
const consistent = (offer: Offer) =>
  (offer.verification !== 'flyer_listing' || offer.window !== null) && (offer.basis !== 'unsized' || offer.volumeMl === null) && hasShelfCaveat(offer) && !priceError(offer);

/** An address that is not https is never linked. */
const safeUrl = (url: unknown) => (typeof url === 'string' && url.startsWith('https://') ? url : null);

export function parseCatalog(json: unknown): Parsed {
  if (!record(json)) return { kind: 'invalid' };
  const { metadata, anchor, stores, offers, notes } = json as Json;
  const version = metadata?.['schemaVersion'];
  if (!text(version)) return { kind: 'invalid' };
  if (version.split('.')[0] !== MAJOR) return { kind: 'version' };
  if (!passes(metadata, { edition: text, verifiedDate: date, verifiedAt: instant }) || !passes(anchor, { postalCode: text }) || !Array.isArray(stores) || !Array.isArray(offers)) {
    return { kind: 'invalid' };
  }

  const kept: Store[] = stores
    .filter((store) => passes(store, STORE))
    .map((store: Store) => ({
      ...store,
      phone: typeof store.phone === 'string' && /\d/.test(store.phone) ? store.phone : '',
      hours: typeof store.hours === 'string' && store.hours.trim() ? store.hours : null,
      sourceUrls: store.sourceUrls.map(safeUrl),
    }));
  const storeIds = new Set(kept.map((store) => store.id));
  const accepted: Offer[] = [];
  const rejected: string[] = [];
  // A repeated id would be counted twice, so only the first record to use it is read.
  const offerIds = new Set<string>();
  offers.forEach((offer: any, index: number) => {
    if (passes(offer, OFFER) && !offerIds.has(offer.id) && storeIds.has(offer.storeId) && consistent(offer)) {
      offerIds.add(offer.id);
      accepted.push({ ...offer, sourceUrl: safeUrl(offer.sourceUrl) });
    } else rejected.push(String(offer?.id ?? `offer ${index + 1}`));
  });
  return { kind: 'ok', catalog: { metadata, anchor, stores: kept, offers: accepted, notes: Array.isArray(notes) ? notes : [] } as Catalog, rejected };
}
