// The guide's own words. Anything about safety or what a label must say stands beside its named source, and
// nothing here says what is on sale: that is worked out from the catalog, with the date it was checked.
import type { Offer } from '../domain/catalog.ts';

export interface Source { name: string; url: string }
export interface Statement { text: string; source: Source }

export interface Topic {
  id: string;
  heading: string;
  intro: string;
  /** What to look at on the shelf. */
  check: string;
  facts?: Statement[];
  /** Which offers the availability line speaks of. */
  offers?: (offer: Offer) => boolean;
}

const BOTTLED: Source = {
  name: 'Health Canada: Frequently asked questions about bottled water',
  url: 'https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/information-product/frequently-asked-questions-about-bottled-water.html',
};
const PEEL: Source = { name: 'Region of Peel: Water quality reports', url: 'https://www.peelregion.ca/water/drinking-water/water-quality/water-quality-reports' };

export const TOPICS: Topic[] = [
  {
    id: 'spring',
    heading: 'Spring water',
    intro: 'Compare the litre price of two cases, then check where each spring is located.',
    check: 'Does the label say spring water, and where is it from?',
    facts: [{ text: 'Spring and mineral water come from an underground source that is not part of a community supply. Mineral water has more dissolved mineral salts.', source: BOTTLED }],
    offers: ({ water }) => water === 'spring',
  },
  {
    id: 'purified',
    heading: 'Purified water',
    intro: 'Compare the unit price with spring water and check how each bottle was treated.',
    check: 'Which treatment does the label name?',
    facts: [{ text: 'Bottled water that is not spring or mineral water can come from any source, and its label must state how it was treated.', source: BOTTLED }],
    offers: ({ water }) => water === 'purified',
  },
  {
    id: 'sparkling',
    heading: 'Sparkling water',
    intro: 'Can packs and large bottles can hold very different amounts. Compare their prices by the litre.',
    check: 'How many cans, and how big is each one?',
    offers: ({ water }) => water === 'sparkling',
  },
  {
    id: 'store-brands',
    heading: 'Store brands',
    intro: 'Look for the store’s own label. Compare it with a national brand of the same kind of water.',
    check: 'Is the store brand beside the national one, and what does each cost per litre?',
    offers: ({ label }) => label === 'store',
  },
  {
    id: 'sizes',
    heading: 'Read the pack size',
    intro: 'Multiply the number of bottles by the size on the label. Compare the price for the same number of litres.',
    check: 'How many bottles, and how many millilitres in each?',
  },
];

export const AT_HOME: Statement[] = [
  { text: 'Keep bottled water somewhere clean, cool and dry, out of direct sunlight. Refrigerate an opened bottle.', source: BOTTLED },
  { text: 'Water stored for emergencies is best replaced after one year.', source: BOTTLED },
  { text: 'Tap water in Mississauga is tested too, and the Region of Peel publishes the results. Filling a bottle at home is the cheapest water of all.', source: PEEL },
];
