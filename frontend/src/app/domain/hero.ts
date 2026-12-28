// The Best Buy of the Week: which still water leads the page, and how it sits against the rest.
import type { Catalog } from './catalog.ts';
import { caseCents, pricePerLitre, type Rational } from './conversion.ts';
import { kindOf } from './il-sorso.ts';
import { isShelfPrice, listOffers, offerCents, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

export interface Saving { percent: string; median: Rational }
export interface HeroSelection { hero: Listed; alsoAt: Listed[]; count: number; saving: Saving | null; shelfPrices: Listed[]; cheaperShelf: Listed | null }

/** Still water with a known volume, at an open store in Mississauga, whatever its flyer says today. */
const isStill = ({ offer, store }: Listed) =>
  kindOf(offer) === 'still' && pricePerLitre(offer) !== null && store.status === 'open' && store.inMississauga;

const byText = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** Cheapest to the cent, then nearest, then by store and offer id. */
function order(a: Listed, b: Listed): number {
  const x = caseCents(pricePerLitre(a.offer)!);
  const y = caseCents(pricePerLitre(b.offer)!);
  if (x !== y) return x < y ? -1 : 1;
  return a.store.drivingKm - b.store.drivingKm || byText(a.store.id, b.store.id) || byText(a.offer.id, b.offer.id);
}

/** The middle of the unrounded prices; the mean of the two middle ones for an even count. */
function median(prices: Rational[]): Rational {
  const sorted = [...prices].sort((a, b) => {
    const difference = a.num * b.den - b.num * a.den;
    return difference < 0n ? -1 : difference > 0n ? 1 : 0;
  });
  const half = sorted.length >> 1;
  const upper = sorted[half];
  if (sorted.length % 2) return upper;
  const lower = sorted[half - 1];
  return { num: lower.num * upper.den + upper.num * lower.den, den: 2n * lower.den * upper.den };
}

/** (median − price) ÷ median × 100, rounded half up to one decimal; a price above the median gives "0.0". */
export function savingPercent(price: Rational, middle: Rational): string {
  const num = middle.num * price.den - price.num * middle.den;
  if (num <= 0n) return '0.0';
  const den = middle.num * price.den;
  const tenths = (2000n * num + den) / (2n * den);
  return `${tenths / 10n}.${tenths % 10n}`;
}

const stillToday = (listed: Listed[]): Listed[] => listed.filter((entry) => isCurrent(entry.status) && isStill(entry)).sort(order);

/** Today's still water on a flyer, the best buy first. */
export const stillWater = (listed: Listed[]): Listed[] => stillToday(listed).filter((entry) => !isShelfPrice(entry.offer));

export function selectHero(listed: Listed[]): HeroSelection | null {
  const set = stillWater(listed);
  const hero = set[0];
  if (!hero) return null;
  const cents = caseCents(pricePerLitre(hero.offer)!);
  const alsoAt = set.slice(1).filter((entry) => caseCents(pricePerLitre(entry.offer)!) === cents);
  let saving: Saving | null = null;
  // Shelf prices are what the flyer is measured against, so they count towards the usual price.
  const all = stillToday(listed);
  if (all.length >= 3) {
    const middle = median(all.map((entry) => pricePerLitre(entry.offer)!));
    const percent = savingPercent(pricePerLitre(hero.offer)!, middle);
    if (percent !== '0.0') saving = { percent, median: middle };
  }
  // Keep all qualifying shelf observations in case-price order, including a tie.
  const shelfPrices = all.filter((entry) => isShelfPrice(entry.offer) && caseCents(pricePerLitre(entry.offer)!) <= cents);
  return { hero, alsoAt, count: all.length, saving, shelfPrices, cheaperShelf: shelfPrices[0] ?? null };
}

export interface ShelfAlternative { entry: Listed; matches: boolean }

/** The caveats belong beside the best buy wherever that flyer is shown (L2-035.5). */
export function shelfAlternatives(listed: Listed[], ids: string[]): ShelfAlternative[] {
  if (!ids.length) return [];
  const pick = selectHero(listed);
  if (!pick || ![pick.hero, ...pick.alsoAt].some(({ offer }) => ids.includes(offer.id))) return [];
  return pick.shelfPrices.map(entry => ({
    entry,
    matches: offerCents(entry.offer) === offerCents(pick.hero.offer),
  }));
}

/** With no deal today: the best buy of the day the catalog was checked, if it has since lapsed. */
export function lastBest(catalog: Catalog, listed: Listed[]): Listed | null {
  const then = selectHero(listOffers(catalog.offers, catalog.stores, Date.parse(catalog.metadata.verifiedAt)))?.hero;
  const now = then && listed.find((entry) => entry.offer.id === then.offer.id);
  return now && (now.status.kind === 'expired' || now.status.kind === 'stale') ? now : null;
}
