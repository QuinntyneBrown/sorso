import fixture from '../../../e2e/fixtures/catalog.source.json';
import { parseCatalog } from './parse-catalog';

const shelf = fixture.offers.find((offer) => offer.verification === 'chain_shelf_price')!;
const flyer = fixture.offers.find((offer) => offer.verification === 'flyer_listing')!;

describe('catalog evidence', () => {
  // Traces to: L2-031.3 (part), L2-045.1 (part)
  it.each([undefined, null, '', '  \t', 1])('rejects a shelf price with caveat %j and keeps the flyer', (caveat) => {
    const parsed = parseCatalog({ ...fixture, offers: [{ ...shelf, caveat }, flyer] });
    expect(parsed).toMatchObject({ kind: 'ok', rejected: [shelf.id], catalog: { offers: [flyer] } });
  });

  // Traces to: L2-045.1 (part)
  it('keeps the checked shelf prices and their caveats', () => {
    const parsed = parseCatalog(fixture);
    expect(parsed).toMatchObject({ kind: 'ok', rejected: [], catalog: { offers: fixture.offers } });
  });
});

describe('catalog record guard', () => {
  const unsized = fixture.offers.find((offer) => offer.basis === 'unsized')!;
  const load = (offers: unknown[], metadata: object = fixture.metadata) => parseCatalog({ ...fixture, metadata, offers });
  const bad = { ...flyer, id: 'bad-record' };

  // Traces to: L2-045.1
  it.each<[string, object]>([
    ['no product name', { productName: undefined }],
    ['an unknown brand', { brand: 'acme' }],
    ['an unknown verification', { verification: 'rumour' }],
    ['a price of zero', { price: 0 }],
    ['a pack with no volume', { volumeMl: null }],
    ['a window that ends before it starts', { window: { from: '2026-12-31', to: '2026-12-30' } }],
    ['a flyer listing with no window', { window: null }],
    ['an unsized basis with a volume', { basis: 'unsized' }],
  ])('leaves out an offer with %s and keeps the others', (_name, change) => {
    expect(load([{ ...bad, ...change }, flyer, unsized])).toMatchObject({ kind: 'ok', rejected: [bad.id], catalog: { offers: [flyer, unsized] } });
  });

  // Traces to: L2-045.2
  it('leaves out an offer from a store that is not in the file', () => {
    expect(load([{ ...bad, storeId: 'nowhere' }, flyer])).toMatchObject({ kind: 'ok', rejected: [bad.id], catalog: { offers: [flyer] } });
  });

  // Traces to: L2-045.1, L2-045.3
  it('counts an offer id once, leaving out the later record that repeats it', () => {
    expect(load([flyer, { ...flyer, price: 0.01 }])).toMatchObject({ kind: 'ok', rejected: [flyer.id], catalog: { offers: [flyer] } });
  });

  // Traces to: L2-038.2
  it('keeps every offer of a higher minor version, ignoring what it does not know', () => {
    const newer = fixture.offers.map((offer) => ({ ...offer, addedLater: true }));
    expect(load(newer, { ...fixture.metadata, schemaVersion: '1.99' })).toMatchObject({ kind: 'ok', rejected: [], catalog: { offers: newer } });
  });

  // Traces to: L2-038.3
  it.each(['0.9', '2.0', '10.0'])('takes no offer from version %s', (schemaVersion) => {
    expect(load(fixture.offers, { ...fixture.metadata, schemaVersion })).toEqual({ kind: 'version' });
  });
});
