// What one row says. Every word comes from the catalog or a calculation on it (L2-035).
import type { Offer, Pack, Store, Water } from '../domain/catalog.ts';
import { formatCad, IN_UNIT, unitPrices } from '../domain/conversion.ts';
import { BRAND_CHOICES } from '../domain/filters.ts';
import { notRatedReason, type NotRated, type Score } from '../domain/il-sorso.ts';
import type { Unit } from '../core/codecs.ts';
import { UNIT_NAMES } from '../units/unit-names.ts';
import { isShelfPrice, type Listed } from '../domain/leaderboard.ts';
import { isCurrent, torontoDate, type OfferStatus } from '../domain/offer-status.ts';

export const WATER_NAMES: Record<Water, string> = { spring: 'Spring water', purified: 'Purified water', sparkling: 'Sparkling water' };

export const PACK_NAMES: Record<Pack, string> = { small_bottles: 'small bottles', large_bottles: '1 L bottles', cans: 'cans', unstated: 'size not given' };

/** Finishes "Not rated: …" on a row and "no score because …" in the explanation. */
export const NOT_RATED: Record<NotRated, string> = {
  expired: 'the flyer has expired',
  stale: 'the price is stale',
  upcoming: 'the flyer has not started',
  'size not published': 'the listing gives no pack size',
  'shelf price': 'it is a shelf price for the chain, not a flyer price at this store',
};

export const LABELS: Record<Offer['label'], string> = { store: 'Store brand', national: 'National brand', unspecified: 'Brand not named' };

/** "12 L", "4.26 L". */
export const litres = (ml: number) => `${ml / 1000} L`;

const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-CA', { ...options, timeZone: 'UTC' });
const short = format({ month: 'short', day: 'numeric' });
const long = format({ month: 'short', day: 'numeric', year: 'numeric' });
export const shortDate = (date: string) => short.format(Date.parse(date));
export const longDate = (date: string) => long.format(Date.parse(date));

/** Driving distance, as every list and dossier shows it (L2-023). */
export const kilometres = (km: number) => `${km.toFixed(2)} km`;

/** A store's name where nothing else on the screen says it is out of town (L2-005.4). */
export const placedName = (store: Store, name = storeName(store).name) => (store.inMississauga ? name : `${name} (Outside Mississauga)`);

const money = (dollars: number) => formatCad({ num: BigInt(Math.round(dollars * 100)), den: 1n });
export const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

/** "Metro (Iona Plaza / Mississauga Valley)" is a name and a branch. */
export function storeName(store: Store): { name: string; branch: string } {
  const [, name, branch = ''] = /^([^(]*?)\s*(?:\((.*)\))?\s*$/.exec(store.name) ?? [];
  return name ? { name, branch: branch.split(';')[0] } : { name: store.name, branch: '' };
}

export interface Badge { tone: 'good' | 'warn' | 'danger'; text: string; icon?: boolean }

function statusBadge(offer: Offer, status: OfferStatus): Badge {
  const verified = torontoDate(Date.parse(offer.verifiedAt));
  switch (status.kind) {
    case 'expired': return { tone: 'danger', text: `Expired ${shortDate(offer.window!.to)}`, icon: true };
    case 'stale': return { tone: 'danger', text: `Stale — checked ${longDate(verified)}`, icon: true };
    case 'upcoming': return { tone: 'warn', text: `Starts ${shortDate(offer.window!.from)}` };
    case 'endsToday': return { tone: 'warn', text: 'Ends tonight' };
    default:
      return offer.window ? { tone: 'good', text: `Ends ${shortDate(offer.window.to)}` } : { tone: 'warn', text: 'Shelf price, confirm in store' };
  }
}

export type OfferView = ReturnType<typeof offerView>;

export function offerView(entry: Listed, unit: Unit, score?: Score) {
  const { offer, store, status } = entry;
  const reason = notRatedReason(entry);
  const units = unitPrices(offer);
  const { name, branch } = storeName(store);
  const verified = torontoDate(Date.parse(offer.verifiedAt));
  const brand = BRAND_CHOICES[offer.brand];
  const label = LABELS[offer.label];
  const estimate = `${store.driveMin.min}–${store.driveMin.max} min, ${kilometres(store.drivingKm)}`;
  const drive = `Drive (estimate) ${estimate}`;
  const pack = `${money(offer.price)} for ${offer.advertisedUnit}`;
  const amount = units?.[IN_UNIT[unit]] ?? money(offer.price);
  const per = UNIT_NAMES[unit].per;
  const perCase = units && `${units.perCase} for 24 × 500 mL`;
  const advertised = `${isShelfPrice(offer) ? 'Listed' : 'Advertised'} ${pack}`;
  // A flyer offer can stay current past seven days; its age is then said outright (L2-033).
  const age = isCurrent(status) && status.ageDays > 7 ? `${status.ageDays} days ago` : null;
  const date = statusBadge(offer, status);
  const datedShelf = isShelfPrice(offer) && isCurrent(status);
  const dateFlag = isCurrent(status) ? null : date;
  const rowBadges: Badge[] = datedShelf || dateFlag ? [] : [date];
  const badges: Badge[] = [date];
  if (offer.basis === 'unsized') badges.push({ tone: 'warn', text: 'Pack size not given' });
  if (!store.inMississauga) {
    const outside: Badge = { tone: 'warn', text: 'Outside Mississauga' };
    badges.push(outside);
    rowBadges.push(outside);
  }
  const volume = offer.volumeMl;
  return {
    id: offer.id,
    storeId: store.id,
    kind: [...new Set([brand, WATER_NAMES[offer.water], capital(PACK_NAMES[offer.pack]), label])].join(' · '),
    score: score?.total ?? null,
    notRated: reason && NOT_RATED[reason],
    store: name,
    branch,
    product: offer.productName,
    what: `${offer.productName}, ${pack} · ${kilometres(store.drivingKm)}`,
    facts: [...new Set([brand, label, WATER_NAMES[offer.water], volume && (volume.min === volume.max ? litres(volume.min) : null)])].filter(Boolean).join(' · '),
    badges,
    rowBadges,
    datedShelf,
    dateFlag,
    verified: age ? `Checked ${longDate(verified)} · ${age}` : `Checked ${shortDate(verified)}`,
    verifiedOn: [`Checked on ${longDate(verified)}`, age].filter(Boolean).join(' · '),
    sourceUrl: offer.sourceUrl,
    sourceLabel: `Source for ${offer.productName} at ${name}`,
    advertised,
    estimate,
    pack,
    shelf: isShelfPrice(offer),
    serving: unit === 'case' || perCase === pack ? null : perCase,
    detailFacts: [advertised, units && `${amount} ${per}`, drive].filter(Boolean).join(' · '),
    amount,
    per,
    sized: !!units,
    condition: offer.memberCondition ?? null,
    packRange: volume && volume.min !== volume.max ? `The pack holds ${volume.min / 1000} to ${litres(volume.max)}. We price it by the smaller one.` : null,
    caveat: offer.caveat ?? null,
  };
}
