import type { Catalog, Store } from '../domain/catalog';
import { CASE_ML, costOf, formatCad, pricePerLitre } from '../domain/conversion';
import { BRAND_CHOICES } from '../domain/filters';
import { selectHero, shelfAlternatives } from '../domain/hero';
import { judge, type dealIn } from './typed-deal';
import { kindOf } from '../domain/il-sorso';
import { board, isShelfPrice, listOffers, type Listed, type Ranked } from '../domain/leaderboard';
import { isCatalogStale } from '../domain/offer-status';
import { TOPICS } from '../guide-page/guide.content';
import { UNIT_NAMES } from '../units/unit-names';
import { kilometres, longDate, offerView, placedName } from '../offer-row/offer-view';
import type { Unit } from '../units/unit-store';
import { forQuantity, withinBudget } from './budget';
import { leftOut, permits, type Query } from './query';
import type { Unheld } from './unheld';
import type { Result } from './water-reader';

/** The reply about tap water, which the guide covers beside its named source. */
const AT_HOME_ANSWER = {
  id: 'home',
  link: 'Read it in the Guide',
  intro: 'Tap water in Mississauga is tested, and the Region of Peel publishes the results. The Guide links to its reports.',
};

export interface Turn {
  question: string;
  query: Query;
  result: Result;
  sticker?: ReturnType<typeof dealIn>;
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

function storeAnswer(store: Store, fact: Query['storeFact']): string {
  const name = placedName(store, store.name);
  if (fact === 'address') return `${name} is at ${store.address}.`;
  if (fact === 'phone') return store.phone ? `Call ${name} at ${store.phone}.` : `${name}. Phone number not published.`;
  if (fact === 'hours') {
    const hours = store.hours ? `${name} lists ${store.hours}.` : `${name}. Hours not published.`;
    return [hours, store.holidayNote, store.phone].filter(Boolean).join(' ');
  }
  if (fact === 'distance') {
    const { min, max } = store.driveMin;
    return `${name} is ${kilometres(store.drivingKm)} by road from L5A 4E6. Estimated drive time is ${min}–${max} min.`;
  }
  return name;
}

function quantityAnswer(entry: Ranked, query: Query): string {
  const { offer } = entry;
  const result = forQuantity(offer, query);
  if (!result) return `The listing for ${offer.productName} does not specify one bottle count. Check the pack in store.`;
  const { packs, units, total } = result;
  const cost = formatCad({ num: total, den: 1n });
  const size = offer.advertisedUnit.replace(/^\d+\s*[×x]\s*/, '');
  const supplied = units === null ? '' : ` ${packs === 1 ? 'supplies' : 'supply'} ${units} × ${size}`;
  return `${packs} pack${packs === 1 ? '' : 's'} of ${offer.productName} at ${offerView(entry, 'L').store}${supplied} for ${cost} total.`;
}

function budgetAnswer(entry: Ranked | undefined, cents: number): string {
  const limit = formatCad({ num: BigInt(cents), den: 1n });
  if (!entry) return `No whole pack fits your ${limit} budget with these choices.`;
  const { packs, total, units, unit } = withinBudget(entry.offer, cents);
  const containers = units === null ? '' : ` (${units} ${unit}${units === 1 ? '' : 's'})`;
  const cost = formatCad({ num: total, den: 1n });
  const name = offerView(entry, 'L').store;
  return `At ${name}, ${limit} buys ${packs} pack${packs === 1 ? '' : 's'} of ${entry.offer.productName}${containers} for ${cost} total.`;
}

function matches(query: Query, { offer, store }: Listed): boolean {
  return permits(offer, query.exclude)
    && (!query.storeId || query.storeId === store.id)
    && (!query.brand || query.brand === offer.brand)
    && (!query.kind || query.kind === kindOf(offer))
    && (!query.water || query.water === offer.water)
    && (!query.pack || query.pack === offer.pack)
    && (!query.label || query.label === offer.label)
    && (query.maxKm === undefined || store.drivingKm <= query.maxKm);
}

export function answers(turns: Turn[], catalog: Catalog, time: number, unit: Unit) {
  if (!turns.length) return [];
  const catalogStale = isCatalogStale(catalog.metadata.verifiedDate, catalog.offers, time);
  const listed = listOffers(catalog.offers, catalog.stores, time);
  const { ranked, unranked } = board(listed);
  const best = catalogStale ? undefined : selectHero(listed)?.hero;
  const byId = new Map(ranked.map(entry => [entry.offer.id, entry]));
  return turns.map(({ question, query, result, sticker }) => {
    const ids = sticker && typeof sticker !== 'string' && best ? [best.offer.id] : result.ids;
    const entries = ids.map(id => byId.get(id)).filter((entry): entry is Ranked => !!entry);
    // A name we lack has no price to be stale or expired.
    const lacked = query.unheld;
    const branch = query.intent === 'store' ? catalog.stores.find(store => store.id === query.storeId) : undefined;
    const shop = branch && {
      id: branch.id, checked: longDate(branch.verifiedDate), source: branch.sourceUrls.find(Boolean),
      text: storeAnswer(branch, query.storeFact),
    };
    const shopping = !sticker && !query.invalidBudget && query.intent !== 'store' && !lacked && query.intent !== 'guide' && query.intent !== 'scope';
    const stale = shopping && (catalogStale || result.stale);
    const expired = entries.length !== ids.length;
    const cards = stale || expired ? [] : entries.map(e => offerCard(e, unit, CASE_ML));
    const found = query.topic === AT_HOME_ANSWER.id ? AT_HOME_ANSWER : TOPICS.find(item => item.id === query.topic);
    const topic = query.intent !== 'guide' || !found ? undefined
      : { id: found.id, intro: found.intro, link: 'link' in found ? found.link : `${found.heading} in the buyer’s guide` };
    const ending = query.intent === 'end' && shopping && !expired && !stale
      ? entries[0] ?? unranked.find(entry => matches(query, entry)) : undefined;
    const ranking = query.intent === 'ranking' && !stale
      ? catalog.stores.find(store => store.id === query.storeId) : undefined;
    const shelf = ranking && unranked.find(({ offer }) => offer.storeId === ranking.id && isShelfPrice(offer));
    const reference = ending ?? shelf;
    const proof = reference && offerView(reference, unit);
    const reason = ranking && (proof
      ? `I only rank flyer prices. ${proof.store} has a chain shelf price of ${proof.sized ? proof.amount + ' ' + UNIT_NAMES[unit].per : proof.advertised}. Please confirm in store. ${proof.caveat ?? ''}`
      : `I have no current chain shelf price for ${placedName(ranking)}. I only rank flyer prices.`);
    const deadline = ending && proof && (ending.offer.window
      ? `${proof.product} at ${proof.store} ends ${longDate(ending.offer.window.to)}.`
      : `${proof.product} at ${proof.store} is a chain shelf price with no published end date. ${proof.caveat ?? ''}`);
    const missing = !reference && shopping && !stale && !expired && !cards.length;
    const compare = result.total > 1 && cards.length === 1 && query.intent === 'price';
    const purchase = cards.length === 1 && (query.bottles || query.cases)
      ? quantityAnswer(entries[0], query) : undefined;
    const spending = shopping && query.budgetCents && query.intent !== 'compare'
      ? budgetAnswer(entries[0], query.budgetCents) : undefined;
    const reply = sticker ? judge(sticker, unit, best)
      : query.invalidBudget ? 'Give me one budget in dollars, with up to two decimal places.'
      : shop ? shop.text
      : lacked ? notHeld(lacked)
      : stale ? 'These prices need checking. I can’t recommend a current price.'
      : expired ? 'This offer has expired. Check again for a current price.'
      : reason ?? deadline ?? spending ?? purchase ?? topic?.intro ?? introduction(query, result, cards);
    const lead = shopping && query.exclude?.length ? `${reply} ${leftOut(query.exclude)}` : reply;
    const next = stale ? null : expired ? 'Check again' : compare ? 'Compare the top two'
      : missing && query.brand ? 'Try any brand' : null;
    const shelves = shelfAlternatives(listed, cards.map(card => card.id));
    return { question, lead, shelves, shop, reference: cards.length ? undefined : proof, cards, amount: '24 × 500 mL', topic, next, missing: missing || !!lacked, stale };
  });
}

function notHeld({ product, store }: Unheld): string {
  return `I have no price ${[product && `for ${product}`, store && `at ${store}`].filter(Boolean).join(' ')} near L5A 4E6.`;
}

function introduction(query: Query, result: Result, cards: ReturnType<typeof offerCard>[]): string {
  const water = [query.brand && query.brand !== 'unnamed' ? BRAND_CHOICES[query.brand] : '', query.water ?? query.kind ?? '', query.brand ? '' : 'water'].filter(Boolean).join(' ');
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
