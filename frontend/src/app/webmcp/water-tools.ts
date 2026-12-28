import { declareExperimentalWebMcpTool, inject } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { WATERS } from '../domain/catalog';
import { buildComparison } from '../domain/compare';
import { unitPrices } from '../domain/conversion';
import { BRAND_CHOICES, KIND_CHOICES, LABEL_CHOICES, PACK_CHOICES } from '../domain/filters';
import { kindOf } from '../domain/il-sorso';
import { board, listOffers, type Ranked } from '../domain/leaderboard';
import { isCatalogStale } from '../domain/offer-status';
import { offerView, placedName } from '../offer-row/offer-view';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { CLOCK } from '../time/clock';

const invalid = { status: 'invalid', message: 'Check the arguments against the tool schema.' };
const unavailable = { status: 'unavailable', message: 'Search again for current ranked offers.' };

function fields(input: unknown, allowed: string[]): input is Record<string, unknown> {
  return !!input && typeof input === 'object' && !Array.isArray(input)
    && Object.keys(input).every(key => allowed.includes(key));
}

function isId(id: unknown): id is string {
  return typeof id === 'string' && id.length > 0 && id.trim() === id;
}

function describe(entry: Ranked) {
  const { offer, store, status } = entry;
  const view = offerView(entry, 'L');
  return {
    offerId: offer.id, storeId: store.id, product: offer.productName, store: placedName(store, store.name), drivingKm: store.drivingKm,
    brand: BRAND_CHOICES[offer.brand], water: offer.water, volumeMl: offer.volumeMl,
    currency: 'CAD', advertised: view.advertised, prices: unitPrices(offer),
    condition: view.condition, caveat: view.caveat, badges: view.badges.map(badge => badge.text),
    verifiedOn: view.verifiedOn, verifiedAt: offer.verifiedAt, sourceUrl: offer.sourceUrl, window: offer.window,
    expiresAt: new Date(status.expiresAt).toISOString(),
  };
}

// Read the clock and repository at invocation time, including after a failed load and retry.
function currentOffers() {
  const state = inject(CatalogRepository).state();
  if (state.kind !== 'ready') return { status: state.kind } as const;
  const { offers, stores, metadata } = state.catalog;
  const now = inject(CLOCK).now();
  const { ranked } = board(listOffers(offers, stores, now));
  return { status: 'ok', ranked, catalogStale: isCatalogStale(metadata.verifiedDate, offers, now) } as const;
}

/** The same ordered page verifies IDs returned across the browser boundary. */
export function searchPage(input: unknown, accept?: (entry: Ranked) => boolean) {
  if (!fields(input, ['pack', 'brand', 'label', 'kind', 'water', 'storeId', 'order', 'maxKm', 'limit', 'offset'])) return invalid;
  const { pack, brand, label, kind, water, storeId, order, maxKm, limit = 5, offset = 0 } = input;
  if (pack !== undefined && (typeof pack !== 'string' || !Object.hasOwn(PACK_CHOICES, pack))) return invalid;
  if (brand !== undefined && (typeof brand !== 'string' || !Object.hasOwn(BRAND_CHOICES, brand))) return invalid;
  if (label !== undefined && (typeof label !== 'string' || !Object.hasOwn(LABEL_CHOICES, label))) return invalid;
  if (kind !== undefined && (typeof kind !== 'string' || !Object.hasOwn(KIND_CHOICES, kind))) return invalid;
  if (water !== undefined && !WATERS.some(known => known === water)) return invalid;
  if (storeId !== undefined && !isId(storeId)) return invalid;
  if (order !== undefined && order !== 'price' && order !== 'drive') return invalid;
  if (maxKm !== undefined && (typeof maxKm !== 'number' || !Number.isFinite(maxKm) || maxKm < 0)) return invalid;
  if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 10) return invalid;
  if (typeof offset !== 'number' || !Number.isSafeInteger(offset) || offset < 0) return invalid;
  const result = currentOffers();
  if (result.status !== 'ok') return result;
  const matches = result.ranked.filter(({ offer, store }) =>
    (brand === undefined || offer.brand === brand) &&
    (pack === undefined || offer.pack === pack) &&
    (label === undefined || offer.label === label) &&
    (kind === undefined || kindOf(offer) === kind) &&
    (water === undefined || offer.water === water) &&
    (storeId === undefined || store.id === storeId) &&
    (maxKm === undefined || store.drivingKm <= maxKm)).filter(entry => !accept || accept(entry));
  // A stable sort keeps the cheaper offer first at a given driving distance.
  if (order === 'drive') matches.sort((a, b) => a.store.drivingKm - b.store.drivingKm);
  return { status: 'ok', catalogStale: result.catalogStale, total: matches.length, entries: matches.slice(offset, offset + limit) } as const;
}

function search(input: unknown) {
  const page = searchPage(input);
  if (!('entries' in page)) return page;
  const { entries, ...summary } = page;
  return { ...summary, offers: entries.map(describe) };
}

function compare(input: unknown) {
  if (!fields(input, ['offerIds'])) return invalid;
  const ids = input['offerIds'];
  if (!Array.isArray(ids) || ids.length < 2 || ids.length > 3 || !ids.every(isId) || new Set(ids).size !== ids.length) return invalid;
  const result = currentOffers();
  if (result.status !== 'ok') return result;
  const entries: Ranked[] = [];
  for (const id of ids) {
    const match = result.ranked.find(entry => entry.offer.id === id);
    if (!match) return unavailable;
    entries.push(match);
  }
  return {
    status: 'ok', catalogStale: result.catalogStale, offers: entries.map(describe),
    cheapestIds: [...buildComparison(entries).cheapestIds],
  };
}

/** The on-page agent can call the same reads when the browser lacks a WebMCP consumer API. */
export const waterReads = { search_water_offers: search, compare_water_offers: compare };

function save(input: unknown, signal: AbortSignal) {
  if (!fields(input, ['offerId']) || !isId(input['offerId'])) return invalid;
  const result = currentOffers();
  if (result.status !== 'ok') return result;
  const entry = result.ranked.find(item => item.offer.id === input['offerId']);
  if (!entry) return unavailable;
  const detail = describe(entry);
  const prompt = ['Add to La Mia Lista?', detail.product, detail.store, detail.advertised, detail.condition, detail.caveat, detail.verifiedOn, ...detail.badges]
    .filter(Boolean).join('\n');
  if (signal.aborted || !window.confirm(prompt) || signal.aborted) return { status: 'cancelled' };
  // A flyer can end while the browser is waiting for the shopper.
  const latest = currentOffers();
  if (latest.status !== 'ok' || !latest.ranked.some(item => item.offer === entry.offer)) return unavailable;
  return { status: inject(ShortlistStore).add(entry.offer.id) };
}

/** L2-060. Angular scopes registration to this page. Optional browser support must never block startup. */
export function registerWaterTools() {
  const offerId = { type: 'string', minLength: 1, description: 'Exact offerId from search_water_offers.' };
  const schema = (properties: object, required: string[] = []) => ({
    type: 'object', properties, required, additionalProperties: false,
  });
  const register = (tool: Parameters<typeof declareExperimentalWebMcpTool>[0]) => {
    // The browser may deny individual tools. Leave the others and ordinary browsing available.
    void declareExperimentalWebMcpTool(tool).catch(() => undefined);
  };
  register({
    name: 'search_water_offers',
    description: 'Find current flyer prices for bottled water near L5A 4E6, Mississauga, cheapest per litre first. CAD prices, conditions and sources. Check catalogStale.',
    annotations: { readOnlyHint: true },
    inputSchema: schema({
      brand: { type: 'string', enum: Object.keys(BRAND_CHOICES) },
      label: { type: 'string', enum: Object.keys(LABEL_CHOICES), description: 'Store brand or national brand.' },
      kind: { type: 'string', enum: Object.keys(KIND_CHOICES) },
      water: { type: 'string', enum: [...WATERS], description: 'Spring, purified or sparkling water.' },
      pack: { type: 'string', enum: Object.keys(PACK_CHOICES) },
      storeId: { type: 'string', minLength: 1, description: 'Limit results to a store from a previous search.' },
      order: { type: 'string', enum: ['price', 'drive'], default: 'price' },
      maxKm: { type: 'number', minimum: 0, description: 'Maximum driving kilometres from L5A 4E6.' },
      offset: { type: 'integer', minimum: 0, default: 0, description: 'Skip this many matches to get the next page.' },
      limit: { type: 'integer', minimum: 1, maximum: 10, default: 5 },
    }),
    execute: search,
  });
  register({
    name: 'compare_water_offers',
    description: 'Compare two or three current offers. cheapestIds includes all ties for the lowest cost per 24 × 500 mL.',
    annotations: { readOnlyHint: true },
    inputSchema: schema({ offerIds: { type: 'array', items: offerId, minItems: 2, maxItems: 3, uniqueItems: true } }, ['offerIds']),
    execute: compare,
  });
  register({
    name: 'save_water_offer',
    description: 'Ask the shopper to confirm adding one current offer to La Mia Lista on this device.',
    annotations: { readOnlyHint: false },
    inputSchema: schema({ offerId }, ['offerId']),
    execute: (input, { signal }) => save(input, signal),
  });
}
