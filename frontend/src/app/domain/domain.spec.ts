import type { Catalog, Offer, Store } from './catalog.ts';
import { calculate, compareToHero } from './calculator.ts';
import { parseCalculatorField } from './calculator-input.ts';
import { call } from './compare.ts';
import { pricePerLitre, unitPrices } from './conversion.ts';
import { activeFilters, applyFilters, NO_FILTERS } from './filters.ts';
import { selectHero } from './hero.ts';
import { scoreAll } from './il-sorso.ts';
import { board, listOffers, lowestOffer } from './leaderboard.ts';
import { parsePlan, shoppingQuery } from '../chat-page/query.ts';

const NOON = Date.parse('2026-12-27T12:00:00-05:00');
const store = (id: string, drivingKm: number, more: Partial<Store> = {}) => ({ id, name: id, chain: id, status: 'open', inMississauga: true, drivingKm, ...more }) as Store;
const offer = (id: string, price: number, more: Partial<Offer> = {}): Offer => ({
  id, storeId: 'near', productName: id, brand: 'selection', label: 'store', water: 'spring', pack: 'small_bottles', price, basis: 'pack',
  advertisedUnit: '24 × 500 mL', volumeMl: { min: 12000, max: 12000 }, window: { from: '2026-12-24', to: '2026-12-30' },
  verification: 'flyer_listing', verifiedAt: '2026-12-27T09:00:00-05:00', sourceUrl: null, ...more,
});
const stores = [store('near', 2), store('far', 10)];
const list = (offers: Offer[], now = NOON) => listOffers(offers, stores, now);

describe('price per litre', () => {
  // Traces to: L2-009.1 (part)
  it('turns a case into a litre, a bottle and 24 bottles', () => {
    expect(unitPrices(offer('a', 3.29))).toEqual({ perLitre: '$0.27', perBottle: '$0.14', perCase: '$3.29' });
  });
  // Traces to: L2-009.1 (part)
  it('compares cans with bottles by volume', () => {
    expect(unitPrices(offer('cans', 5.75, { volumeMl: { min: 4260, max: 4260 } }))).toEqual({ perLitre: '$1.35', perBottle: '$0.67', perCase: '$16.20' });
  });
  // Traces to: L2-006.8 (part), L2-009.3
  it('prices a pack of uncertain size by the smaller, and gives no figure without a size', () => {
    expect(unitPrices(offer('p', 7.5, { volumeMl: { min: 2640, max: 3000 } }))!.perLitre).toBe('$2.84');
    expect(pricePerLitre(offer('u', 6.99, { basis: 'unsized', volumeMl: null }))).toBeNull();
  });
});

describe('best buy of the week', () => {
  const shelf = offer('shelf', 2.98, { window: null, verification: 'chain_shelf_price', storeId: 'far' });
  // Traces to: L2-001.2 (part)
  it('is the lowest still water on a flyer, never sparkling', () => {
    const pick = selectHero(list([offer('dear', 5.99), offer('cheap', 3.29), offer('fizzy', 1, { water: 'sparkling' })]))!;
    expect(pick.hero.offer.id).toBe('cheap');
  });
  // Traces to: L2-001.2 (part), L2-001.5 (part)
  it('never leads with a shelf price, but always points out a lower one', () => {
    const pick = selectHero(list([offer('cheap', 3.29), shelf]))!;
    expect(pick.hero.offer.id).toBe('cheap');
    expect(pick.cheaperShelf?.offer.id).toBe('shelf');
    expect(selectHero(list([offer('cheap', 2.5), shelf]))!.cheaperShelf).toBeNull();
  });
  // Traces to: L2-032.1 (part)
  it('is nobody once the flyer has ended', () => {
    const later = Date.parse('2026-12-31T00:00:00-05:00');
    expect(selectHero(list([offer('cheap', 3.29)], later))).toBeNull();
    expect(selectHero(list([offer('cheap', 3.29)], later - 1))).not.toBeNull();
  });
});

describe('lowest current price of a store', () => {
  const shelf = (id: string, price: number) => offer(id, price, { window: null, verification: 'chain_shelf_price' });
  // Traces to: L2-019.4 (part)
  it('is the cheapest, flyer or shelf, and the flyer price when both are the same', () => {
    expect(lowestOffer(list([offer('flyer', 3.29), shelf('shelf', 2.98)]))!.offer.id).toBe('shelf');
    expect(lowestOffer(list([shelf('a-shelf', 3.29), offer('flyer', 3.29)]))!.offer.id).toBe('flyer');
  });
  // Traces to: L2-019.4 (part)
  it('passes over a price with no size while another has one, and over a lapsed one', () => {
    const unsized = offer('unsized', 1, { basis: 'unsized', volumeMl: null });
    expect(lowestOffer(list([unsized, offer('sized', 3.29)]))!.offer.id).toBe('sized');
    expect(lowestOffer(list([unsized]))!.offer.id).toBe('unsized');
    expect(lowestOffer(list([offer('over', 1, { window: { from: '2026-12-01', to: '2026-12-02' } })]))).toBeUndefined();
  });
});

describe('leaderboard and score', () => {
  // Traces to: L2-006.4 (part), L2-006.5 (part)
  it('ranks flyer prices, shares a rank on a tie and leaves shelf and unsized prices unranked', () => {
    const { ranked, unranked } = board(list([
      offer('b', 5.99), offer('a', 3.29), offer('tie', 3.29, { storeId: 'far' }),
      offer('shelf', 1, { window: null, verification: 'chain_shelf_price' }), offer('unsized', 1, { basis: 'unsized', volumeMl: null }),
    ]));
    expect(ranked.map((e) => [e.offer.id, e.rank])).toEqual([['a', 1], ['tie', 1], ['b', 3]]);
    expect(unranked.map((e) => e.offer.id).sort()).toEqual(['shelf', 'unsized']);
  });
  // Traces to: L2-012.1 (part), L2-012.3 (part), L2-014.1 (part)
  it('scores still water only against still water', () => {
    const scores = scoreAll(list([offer('a', 3.29), offer('b', 5.99), offer('fizzy', 0.5, { water: 'sparkling' })]));
    // Price 100, 2 km = 90, checked today = 100: 60 + 22.5 + 15 = 97.5.
    expect(scores.get('a')!.total).toBe(98);
    expect(scores.get('b')!.total).toBe(38);
    expect(scores.get('fizzy')!.cohort.n).toBe(1);
  });
});

describe('filters, comparison and calculator', () => {
  const offers = [offer('a', 3.29), offer('eska', 5.99, { brand: 'eska', label: 'national', storeId: 'far' }), offer('cans', 5.75, { water: 'sparkling', pack: 'cans', volumeMl: { min: 4260, max: 4260 } })];
  // Traces to: L2-016.1 (part), L2-018.3 (part)
  it('combines filters and can take one off', () => {
    const filters = { ...NO_FILTERS, brand: new Set(['eska'] as const), maxKm: 5 };
    expect(applyFilters(list(offers), filters)).toHaveLength(0);
    const [brand] = activeFilters(filters, stores, (s) => s.name);
    expect(brand.label).toBe('Eska');
    expect(applyFilters(list(offers), { ...NO_FILTERS, kind: 'sparkling' }).map((e) => e.offer.id)).toEqual(['cans']);
  });
  // Traces to: L2-025.2 (part)
  it('calls the cheaper of two and says by how much for the same water', () => {
    expect(call(list(offers.slice(0, 2)))).toMatchObject({
      kind: 'take', winner: { offer: { id: 'a' } }, less: 270n,
    });
  });
  // Traces to: L2-010.1 (part), L2-010.3 (part), L2-011.1 (part)
  it('works out a typed price', () => {
    const typed = calculate({ cents: { num: 500n, den: 1n }, basis: 'bottles', count: { num: 40n, den: 1n }, ml: { num: 500n, den: 1n } });
    expect(typed).toEqual({ perLitre: '$0.25', perBottle: '$0.13', perCase: '$3.00' });
    expect(compareToHero({ num: 25n, den: 1n }, pricePerLitre(offers[0])!)).toEqual({ direction: 'less', delta: '$0.29', percent: '8.8' });
    expect(parseCalculatorField('price', '3,29')).toHaveProperty('error');
  });
});

describe('Ask sorso', () => {
  const named = [store('nf', 4, { name: "Vito's No Frills (Silver Creek)", chain: 'No Frills' })];
  // Traces to: L2-061.8 (part), L2-061.13 (part)
  it.each([
    ['When does No Frills close?', 'hours'],
    ['Is Vito’s No Frills open?', 'hours'],
    ['What is the address of No Frills?', 'address'],
    ["What’s the phone number for Vito's No Frills?", 'phone'],
    ['How far is No Frills?', 'distance'],
  ])('reads %s with and without a model', (question, storeFact) => {
    const expected = { intent: 'store', storeId: 'nf', storeFact };
    expect(shoppingQuery(question, named)).toEqual(expected);
    const plan = parsePlan(JSON.stringify({
      intent: 'store', brand: 'keep', pack: 'keep', kind: 'keep', label: 'keep', topic: 'none', maxKm: 0, bottles: 0,
    }));
    expect(shoppingQuery(question, named, undefined, plan)).toEqual(expected);
    expect(shoppingQuery(question, named, undefined, { intent: 'price', brand: 'eska' })).toEqual(expected);
  });

  // Traces to: L2-061.8 (part), L2-061.9 (part)
  it('uses a store reference but never applies it to a different named shop', () => {
    const previous = shoppingQuery('Hours at No Frills?', named);
    expect(shoppingQuery('What is their phone number?', named, previous))
      .toEqual({ intent: 'store', storeId: 'nf', storeFact: 'phone' });
    expect(shoppingQuery('Hours at Sobeys?', named, previous).storeId).toBeUndefined();
    expect(shoppingQuery('Where is the best water at No Frills?', named).intent).toBe('price');
    expect(shoppingQuery('What is spring water?', named, previous).storeFact).toBeUndefined();
  });

  // Traces to: L2-061.5 (part), L2-061.7 (part), L2-061.9 (part)
  it.each([
    ['How much for 3 cases of Eska?', { intent: 'price', brand: 'eska', bottles: 72 }],
    ['Any sparkling water within 5 km?', { intent: 'price', kind: 'sparkling', maxKm: 5 }],
    ['cheapest cans at No Frills', { intent: 'price', pack: 'cans', storeId: 'nf' }],
    ['can I get cheap water', { intent: 'price' }],
    ['What is spring water?', { intent: 'guide', topic: 'spring' }],
    ['who won the hockey game', { intent: 'scope' }],
  ])('%s', (question, wanted) => expect(shoppingQuery(question, named)).toEqual(wanted));
  // Traces to: L2-061.9 (part)
  it.each([
    ['cheapest purified water', { intent: 'price', kind: 'still', water: 'purified' }],
    ['cheapest spring water', { intent: 'price', kind: 'still', water: 'spring' }],
    ['cheapest still water', { intent: 'price', kind: 'still' }],
    ['sparkling spring water deals', { intent: 'price', kind: 'sparkling' }],
    ['Any Fiji on sale?', { intent: 'price', unheld: { product: 'Fiji' } }],
    ['how much is evian', { intent: 'price', unheld: { product: 'Evian' } }],
    ['Acme water price', { intent: 'price', unheld: { product: 'Acme' } }],
    ['price of distilled water', { intent: 'price', unheld: { product: 'distilled water' } }],
    ['cheapest mineral water', { intent: 'price', unheld: { product: 'mineral water' } }],
    ['cheapest water at Sobeys', { intent: 'price', unheld: { store: 'Sobeys' } }],
    ["what's the price of water at Zed Mart?", { intent: 'price', unheld: { store: 'Zed Mart' } }],
    ['Is tap water safe in Mississauga?', { intent: 'guide', topic: 'home' }],
    ['How do I fix my water heater?', { intent: 'scope' }],
    ['Why is my water bill so high?', { intent: 'scope' }],
    ['Is water wet?', { intent: 'scope' }],
  ])('%s', (question, wanted) => expect(shoppingQuery(question, named)).toEqual(wanted));
  // Traces to: L2-061.9 (part). Ordinary words are never read as a name the catalog lacks.
  it.each([
    'water', 'any water?', 'cheapest bottled water near me today', "What's the best deal on water this week?",
    'Where can I get the cheapest case of water right now, please?', 'cheapest water at the moment', 'Is there any water on sale at No Frills?',
    'cheapest water at Vito\u2019s No Frills', 'How much for two cases of store brand water?', 'cheapest drinking water from here',
    'cheapest water, not cans, under $5', 'Is $4 for 24 bottles a good deal?', 'Any large bottles of fizzy water within five km?',
    'cheapest water for my party', 'I need some water in Mississauga', 'compare national brand water prices',
  ])('%s names nothing unknown', (question) => {
    const query = shoppingQuery(question, named);
    expect(query.unheld).toBeUndefined();
    expect(query.intent).not.toBe('scope');
  });
  // Traces to: L2-061.6 (part), L2-061.9 (part)
  it('does not substitute on a follow-up, until another product or store is named', () => {
    const fiji = shoppingQuery('Any Fiji on sale?', named, { intent: 'price', brand: 'eska' });
    expect(fiji).toEqual({ intent: 'price', unheld: { product: 'Fiji' } });
    expect(shoppingQuery('anything closer?', named, fiji)).toEqual({ intent: 'closest', unheld: { product: 'Fiji' } });
    expect(shoppingQuery('how about Eska instead?', named, fiji)).toEqual({ intent: 'price', brand: 'eska' });
    expect(shoppingQuery('try any brand', named, fiji)).toEqual({ intent: 'price' });
  });
  // Traces to: L2-061.6 (part)
  it('keeps the brand on a follow-up', () => {
    expect(shoppingQuery('anything closer?', named, { intent: 'price', brand: 'eska' })).toEqual({ intent: 'closest', brand: 'eska' });
  });
});

export type { Catalog };
