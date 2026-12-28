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
