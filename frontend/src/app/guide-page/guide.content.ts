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
    intro: 'The everyday case. Most store brands and Eska are spring water, and the price gap between them is wide.',
    check: 'Does the label say spring water, and where is it from?',
    facts: [{ text: 'Spring and mineral water come from an underground source that is not part of a community supply. Mineral water has more dissolved mineral salts.', source: BOTTLED }],
    offers: ({ water }) => water === 'spring',
  },
  {
    id: 'purified',
    heading: 'Purified water',
    intro: 'Aquafina is a familiar name. Compare it with the store-brand spring water beside it before you pick it up.',
    check: 'Which treatment does the label name?',
    facts: [{ text: 'Bottled water that is not spring or mineral water can come from any source, and its label must state how it was treated.', source: BOTTLED }],
    offers: ({ water }) => water === 'purified',
  },
  {
    id: 'sparkling',
    heading: 'Sparkling water',
    intro: 'Cans and one-litre bottles. A 12-pack of cans holds 4.26 L, about a third of a 24-bottle case, so compare by the litre.',
    check: 'How many cans, and how big is each one?',
    offers: ({ water }) => water === 'sparkling',
  },
  {
    id: 'store-brands',
    heading: 'Store brands',
    intro: 'Selection and Irresistible are sold at Metro and Food Basics; PC Blue Menu at No Frills and Superstore. This is usually where the low price is.',
    check: 'Is the store brand beside the national one, and what does each cost per litre?',
    offers: ({ label }) => label === 'store',
  },
  {
    id: 'sizes',
    heading: 'Read the pack size',
    intro: '24, 28 and 40 bottles all look like “a case”. So do 330 mL and 500 mL bottles. The litre price is the only fair one.',
    check: 'How many bottles, and how many millilitres in each?',
  },
];

export const AT_HOME: Statement[] = [
  { text: 'Keep bottled water somewhere clean, cool and dry, out of direct sunlight. Refrigerate an opened bottle.', source: BOTTLED },
  { text: 'Water stored for emergencies is best replaced after one year.', source: BOTTLED },
  { text: 'Tap water in Mississauga is tested too, and the Region of Peel publishes the results. Filling a bottle at home is the cheapest water of all.', source: PEEL },
];
