// Finds a brand, store or kind of water the shopper named that the catalog does not hold (L2-061.9).
// Basic search cannot know every name, so it reads the places a name stands in: "at X", "X water", "price of X".

export interface Unheld {
  product?: string;
  store?: string;
}

/** Kinds of water no listing has. */
const KINDS = /\b(distilled|mineral|alkaline|tonic|flavou?red|coconut|artesian|hydrogen|electrolyte|vitamin|demineralized|deionized|glacier|glacial)(?: water)?\b/;
/** Names shoppers know, found wherever they stand. Any other name is found by its place in the question. */
const BRAND_NAMES = /\b(fiji|evian|dasani|nestle(?: pure life)?|pure life|life brand|montellier|bubly|voss|naya|volvic|smartwater|kirkland|san pellegrino|ice river|la ?croix|schweppes|canada dry|gerolsteiner|great value|compliments|no name)\b/;
const STORE_NAMES = /\b(sobeys|longos|giant tiger|shoppers drug mart|shoppers|t&t|dollarama|amazon|whole foods|farm boy|fortinos|adonis)\b/;

/** Words of an ordinary question. None of them is read as a name. */
const FILLER = new Set(`a about access after again all also am an and another any anyone anything anywhere are area around as at
available back bargain be been before being best better between big bottle bottled bottles bought brand brands bulk but buy buying by
can cans carried carries carry case cases cheap cheaper cheapest check checked choice close closer closest compare cost costs could
crate current currently day deal deals dear decent did distance do does dollar dollars done drink drinking drive driving each either
eight eleven end ends enough even ever every expensive fancy far few find fine five flat flyer flyers for four from fresh fizzy
carbonated bubbly get gets getting give go going good got great grocer grocery had has have having he hello help her here hey hi him
his home hour hours how i if im in instead is it its just keep kind kinds km kilometre kilometres kilometer kilometers know large
last latest least less like liked list little litre litres local locally looking lot love low lower lowest me mean might mine minute
minutes ml moment money month more most much must my near nearby nearer nearest need needed needs new next nice nine no none normal
not now of off offer offers ok on one only open or other our out over pack packs pay per place plain please plus point popular pretty
price priced prices pricing purified quality radius rate really recommend regular remove right round same sale save saving see seen
sell selling sells seven shall she shop shopping shops short should show six size sizes small so soda sold some someone something
sorso sort sparkling spring still stock stocked stocks store stores stuff such summer sure tap taste tastes tell ten than thank
thanks that the their them then there these they thing things think this those three through time to today tomorrow tonight too top
total try twelve two under unit up us usual value very versus visit vs walk walking want wanted wants was water waters way we week
weekend weekly were what whats when where whether which while who whose why will winter with within without wondering work worth
would year yes yesterday yet you your zero mississauga toronto peel ontario canada l5a postal code address phone difference isn't
aren't don't doesn't can't won't what's where's who's how's it's that's there's i'm i'd i've let's
basic bogo budget canadian clean cold coupon coupons discount discounts fair flat glass good health healthy high imported inexpensive mountain natural
nice organic plastic premium pure quality safe single warm`.split(/\s+/));

/** Endings of adjectives and adverbs, such as "affordable" and "quickly". A name that has one is in the list above. */
const DESCRIBES = /^.{3,}(ly|est|able|ible|ish|ive|ed|ing|ical)$/;
const isName = (word: string | undefined) =>
  !!word && /[a-z]/.test(word) && !/\d/.test(word) && !FILLER.has(word) && !DESCRIBES.test(word);

/** Up to three name words that follow or precede a cue. */
function beside(words: string[], at: number, step: 1 | -1): string | undefined {
  const found: string[] = [];
  for (let i = at; found.length < 3 && isName(words[i]); i += step) found.push(words[i]);
  if (!found.length) return undefined;
  return (step === 1 ? found : found.reverse()).join(' ');
}

const titled = (name: string) => (name.includes('&') ? name.toUpperCase() : name.replace(/\b[a-z]/g, letter => letter.toUpperCase()));

/**
 * `text` is the question in lower case; `known` matches every name the catalog does hold.
 * `listed` says the question itself proves it is about water or a grocer.
 */
export function unheldNames(text: string, known: RegExp[]): Unheld & { listed: boolean } {
  let rest = text.normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, "'");
  // "_" marks a name the catalog holds.
  for (const term of known) rest = rest.replace(new RegExp(term.source, 'g'), ' _ ');

  const kind = rest.match(KINDS)?.[1];
  const brand = rest.match(BRAND_NAMES)?.[1];
  const shop = rest.match(STORE_NAMES)?.[1];
  let product = kind ? `${kind} water` : brand && titled(brand);
  let store = shop && titled(shop);
  const listed = !!(product || store);
  rest = rest.replace(KINDS, ' _ ').replace(BRAND_NAMES, ' _ ').replace(STORE_NAMES, ' _ ');

  // Punctuation ends a name, so it stays as a word of its own.
  const words = (rest.match(/[a-z0-9_&'-]+|[^\sa-z0-9_&'-]+/g) ?? [])
    .map(word => (FILLER.has(word) ? word : word.replace(/'s$/, '')));
  const skip = (i: number) => (['the', 'a', 'an', 'any', 'some', 'my'].includes(words[i]) ? i + 1 : i);
  for (const [i, word] of words.entries()) {
    if (!store && (word === 'at' || word === 'from')) {
      const name = beside(words, skip(i + 1), 1);
      store = name && titled(name);
    }
    // The name after "at" is a store, not water.
    if (product || ['at', 'from'].includes(words[i - 1])) continue;
    const before = ['water', 'price', 'prices', 'deals', 'offers'].includes(word) || (word === 'on' && words[i + 1] === 'sale')
      ? beside(words, i - 1, -1) : undefined;
    const after = ['of', 'about', 'any', 'is', 'are', 'have', 'sell', 'sells', 'stock', 'carry', 'carries', 'buy', 'find', 'get'].includes(word)
      ? beside(words, skip(i + 1), 1) : undefined;
    const name = before ?? after;
    product = name && titled(name);
    if (product === store) product = undefined;
  }
  return { ...(product && { product }), ...(store && { store }), listed };
}
