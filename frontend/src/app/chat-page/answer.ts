import type { Catalog } from '../domain/catalog';
import { BOTTLE_ML, CASE_ML, costOf, formatCad, pricePerLitre } from '../domain/conversion';
import { BRAND_CHOICES } from '../domain/filters';
import { board, listOffers, type Ranked } from '../domain/leaderboard';
import { isCatalogStale } from '../domain/offer-status';
import { TOPICS } from '../guide-page/guide.content';
import { kilometres, offerView } from '../offer-row/offer-view';
import type { Unit } from '../units/unit-store';
import type { Query } from './query';
import type { Result } from './water-reader';

export interface Turn {
  question: string;
  query: Query;
  result: Result;
}

function offerCard(entry: Ranked, unit: Unit, ml: number) {
  const view = offerView(entry, unit);
  return {
    ...view,
    warnings: view.badges.slice(1),
    name: view.branch ? `${view.store} (${view.branch})` : view.store,
    packagePrice: view.advertised,
    distance: kilometres(entry.store.drivingKm),
    // Scale the exact price once. Multiplying a displayed price can lose a cent.
    estimate: formatCad(costOf(pricePerLitre(entry.offer)!, ml)),
  };
}

export function answers(turns: Turn[], catalog: Catalog, time: number, unit: Unit) {
  if (!turns.length) return [];
  const catalogStale = isCatalogStale(catalog.metadata.verifiedDate, catalog.offers, time);
  const { ranked } = board(listOffers(catalog.offers, catalog.stores, time));
  const byId = new Map(ranked.map(entry => [entry.offer.id, entry]));
  return turns.map(({ question, query, result }) => {
    const ml = query.bottles ? query.bottles * BOTTLE_ML : CASE_ML;
    const entries = result.ids.map(id => byId.get(id)).filter((entry): entry is Ranked => !!entry);
    const shopping = query.intent !== 'guide' && query.intent !== 'scope';
    const stale = shopping && (catalogStale || result.stale);
    const expired = entries.length !== result.ids.length;
    const cards = stale || expired ? [] : entries.map(e => offerCard(e, unit, ml));
    const topic = query.intent === 'guide' ? TOPICS.find(item => item.id === query.topic) : undefined;
    const missing = shopping && !stale && !expired && !cards.length;
    const compare = result.total > 1 && cards.length === 1 && query.intent === 'price';
    const lead = stale ? 'These prices need checking. I can’t recommend a current price.'
      : expired ? 'This offer has expired. Check again for a current price.'
      : topic?.intro ?? introduction(query, result, cards);
    const next = stale ? null : expired ? 'Check again' : compare ? 'Compare the top two'
      : missing && query.brand ? 'Try any brand' : null;
    return { question, lead, cards, asked: !!query.bottles, amount: `${query.bottles ?? 24} × 500 mL`, topic, next, missing, stale };
  });
}

function introduction(query: Query, result: Result, cards: ReturnType<typeof offerCard>[]): string {
  const water = [query.brand && query.brand !== 'unnamed' ? BRAND_CHOICES[query.brand] : '', query.kind ?? '', query.brand ? '' : 'water'].filter(Boolean).join(' ');
  if (query.intent === 'guide' || query.intent === 'scope') {
    return 'I can help with local water prices, how much a few cases cost, and the buyer’s guide.';
  }
  if (!cards.length) return `I couldn’t find a current flyer price for ${water} near L5A 4E6.`;
  const first = cards[0];
  if (query.intent === 'closest') return `${first.store} is the closest match for ${water}.`;
  if (query.intent === 'compare') {
    if (cards.length < 2) return `I found just one current match for ${water}.`;
    if (result.cheapestIds?.length === 2) return 'These offers cost the same for 24 × 500 mL, to the nearest cent.';
    const winner = cards.find(card => result.cheapestIds?.includes(card.id))!;
    return `${winner.store} costs less for the same amount of water.`;
  }
  return `${first.store} has the lowest flyer price I found for ${water}.`;
}
