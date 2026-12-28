# sorso mocks

Static HTML for every page, dialog and notification of sorso, in every state. The look and the wording come from the
Magic Patterns design; the prices, stores and dates come from [`data/catalog.source.json`](../../data/catalog.source.json);
the behaviour comes from [`docs/specs/L2.md`](../specs/L2.md).

## Open them

Open [`index.html`](index.html) from disk. No server, build or network is needed.

- `?theme=dark` or `?theme=light` sets the theme. So does the sun or moon in the header, the button in the mock bar, or `t`.
- `?chrome=0` hides the mock bar, for screenshots.
- Buttons and links lead to the mock of what they do. Dialogs hold the focus, and Escape closes them.
- Some mocks have a **Note** in the bar, for what a still page cannot show.

## Cast and catalog

Nothing here is made up. The stores are the eight in the catalog: FreshCo, Food Basics & Pharmacy, Metro, Loblaws,
Vito’s No Frills, Real Canadian Superstore, Walmart Supercentre and Costco Wholesale.

| Today in the mock | Used for | What is true that day |
| --- | --- | --- |
| Dec 27, 2026, noon | Every mock that does not say otherwise | 16 current offers: 9 ranked, 7 not. Best buy: Selection at Food Basics, $3.29 for 24 × 500 mL, $0.27 per L |
| Dec 23 | Offers starting soon | Nine flyer offers start on Dec 24 or 25 |
| Dec 30 | Last day, last hour | The best buy ends tonight |
| Dec 31 | No current best buy, expired offers | 6 current, 9 expired, 1 stale. Only Metro’s sparkling flyer still runs, to Jan 6 |
| Jan 2, 2027 | Stale deal card | Shelf prices were checked more than 7 days ago |
| Jan 4 | “These prices need checking” | The whole list is more than 7 days old |
| Jan 7 | No current offer at all | 16 expired or stale |

Ranks and scores are worked out for that day, not typed in. On Dec 23 the price list shows a check date of Dec 27:
those are the real dates, and the day is only there to show the state.

The home member-condition mock marks the position of the optional listing terms. The checked catalog has no member conditions. The default omits the tag.

The saved list holds 30 offers, the comparison 3. `toast/list-full` shows the refusal.

## How it is put together

| File | Holds |
| --- | --- |
| `assets/tokens.css` | Imports the [design system](../design-system/README.md)’s tokens |
| `assets/ui.css` | Imports the design system’s components, in BEM |
| `assets/scene.js` | Lays out the price at the waterline for the window. The page is readable without it |
| `assets/mock.css`, `assets/mock.js` | The mock bar and the click-through. Not part of the product |
| `assets/art/` | The bottle and the can, saved from the design’s own renderer |

`one-dollar`, `leaderboard`, `radar` and `calculator` are sections of the page at `/`. Each also has its own mocks, so its
states can be seen alone; there its title is the `h1`, and on the real page it is an `h2`.

### Tokens

The mocks drew the tokens first and the design system was extracted from them, so both now read the same two files in
`docs/design-system/`. The extraction rounded 14 corners to the nearest of five radii; its README lists each one. The running
app keeps its earlier look in `frontend/src/styles/`.

## Where the L2 states are

| Group (L2-057) | Mocks |
| --- | --- |
| A Best buy | `home` default, member-condition, last-day, no-current-deal, empty; `one-dollar` |
| B Leaderboard | `leaderboard` default, unit-\*, filtered, no-results\*, sort-\*; `filters`; `score` |
| C Radar | `radar`; `dossier` (a drawer from 768px, a sheet below it), no-price; `not-found` store |
| D Tools | `calculator`; `compare`; `lista`; `deal`; `copy-deal`; `not-found` offer |
| E Trust | `guide`; `proof`; `leaderboard` lapsed-shown, shelf-row-open; `deal` expired, stale |
| F Trouble | `home` loading, error, offline-at-load, version-changed, section-error; `banner`; `toast`; `not-found` |
| G Chat | `chat` default, thinking, answered, compared, nothing-found, error, downloading, and the rest |

There is no sign-in, account, settings, notification centre or “no access” screen: the product has none (L2-054).

## Where the design and L2 disagree

L2 wins on behaviour and content; the design wins on wording. Each of these is an open question for the owner.

| L2 | Design | The mocks |
| --- | --- | --- |
| 001, 029, 035. Show qualifying shelf prices with proof | Only the lower one is shown | Repeat the note for an equal observation and keep each catalog caveat |
| 001, 044: with no best buy, other current offers stay and lapsed ones can be shown | Hides everything else | Follow L2 |
| 002: the best buy links to its deal card | No link | Follow L2 |
| 003. Include the usual price for 24 × 500 mL | Only the litre equivalent is shown | Show the case amount and the selected equivalent together |
| 004: a countdown | End date only | Follow L2 |
| 005: every store with no current price is listed | Costco only | Follow L2 |
| 008: figures line up in columns | Proportional figures | Follow L2 |
| 010: “Reset” | “Reset calculator” | Follow the design |
| 010: 40 × 500 mL at $5.39 is 1.8% less | The exact sum gives 1.7% ($0.056 of $3.29) | Follow the exact sum. L2 and the app divide the whole cents shown, $0.06 by $3.29 |
| 011: a comma is refused, with limits | A comma is read as a dot, no limits | Follow L2 |
| 016: a choice that finds nothing cannot be chosen | It can | Follow L2 |
| 018: each filter has its own remove control, and the count is stated | “Clear filters” only | Follow L2 |
| 021: starting-soon and lapsed offers, source links in the dossier | The Prices leaderboard has a Dec 23 preview with `start="upcoming"`. | Follow L2 for lapsed offers and source links. |
| 022: directions start at L5A 4E6 | No start | Follow L2 |
| 025: “Not published” for a pack with no size | “No size given” | Follow the design |
| 025: an expired column carries its label | None | Follow L2 |
| 026: the list holds 30 | 20 | Follow L2 |
| 027: Share copies first, says “Copied”; the dialog is the last resort | Opens the dialog, says “Deal copied” | Follow L2 |
| 030: a control shows expired and stale offers | None | Follow L2 |
| 043: “Check a sticker price now” opens the sum | The sum is always there | Follow the design |
| 044: a state for no current offer at all | None | Added, in the design’s style |
| 051, 063: the tab bar gives way to header links at 768px | At 960px | Follow L2 |
| 059: edition and build in the footer | None | Follow L2 |
| 062: a state with one offer; “4.0” | None; “4” | Follow L2 |
| 064: several notices can be read at once | One at a time | Follow L2 |

Faults in the design that are fixed here: the caption “Counted in 500 mL bottles” ran over the bottles; in the lapsed list
state Eska had expired while Selection, with the same end date, had not.

## Assumptions

- The radar’s “two stores left off” note is the design’s. The catalog does hold a price for each: Giant Tiger $4.47,
  seen in Toronto on Dec 24, and Shoppers Drug Mart $7.00. Neither has a measured store near L5A 4E6.
- Walmart’s “Bottled Water” is counted as spring water in the catalog, though its name does not say so.
- Deal text ends in a path, `/deal/<offer id>`. The site has no address yet.
- States the design lacks (loading shapes, a failed section, stale and expired marks, some chat and storage states) use its
  components and the current app’s wording.

## Check them again

```sh
python3 .claude/skills/writing-html-mocks/scripts/check_mocks.py docs/mocks --write
python3 .claude/skills/writing-html-mocks/scripts/screenshot_mocks.py docs/mocks   # needs Playwright for Python
```

`--write` rebuilds `index.html` and the table below. Screenshots go to `docs/mocks/.cache/`, which git ignores.

## Coverage

<!-- coverage:start -->

Legend: ✅ mock exists · ➖ not applicable (reason in manifest) · ❌ missing

### Pages

| Screen | default | loading | empty | error | unit-bottle | unit-case | last-day | last-hour | member-condition | no-current-deal | error-sticker | error-invalid | offline-at-load | version-changed | section-error | no-results | partial | forbidden | read-only | counting | one-offer | sort-score | sort-near | filtered | no-results-two | row-open | shelf-row-open | all-shown | lapsed-hidden | lapsed-shown | starting-soon | empty-lapsed-shown | focus-rings | all-stores | how-to-read | pin-selected | reset | result-more | result-less | result-same | result-cans | total-volume | invalid | invalid-comma | submitting | two | one | shelf-price | mixed | no-size | no-winner | expired | removed | cleared | lapsed | both-kinds | unlisted | sparkling-cans | stale | topic-open | draft | thinking | answered | missing-source | compared | cases | sparkling | nothing-found | store-hours | missing-contact | guide-answer | judged | excluded | conversation | checking | downloading | download-stopped | on-device | unavailable | model-error | catalog-error | store | offer | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Best Buy of the Week (`home`) | [✅](pages/home/default.html) | [✅](pages/home/loading.html) | [✅](pages/home/empty.html) | [✅](pages/home/error.html) | [✅](pages/home/unit-bottle.html) | [✅](pages/home/unit-case.html) | [✅](pages/home/last-day.html) | [✅](pages/home/last-hour.html) | [✅](pages/home/member-condition.html) | [✅](pages/home/no-current-deal.html) | [✅](pages/home/error-sticker.html) | [✅](pages/home/error-invalid.html) | [✅](pages/home/offline-at-load.html) | [✅](pages/home/version-changed.html) | [✅](pages/home/section-error.html) | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-001`, `L2-002`, `L2-003`, `L2-004`, `L2-008`, `L2-009`, `L2-022`, `L2-023`, `L2-029`, `L2-032`, `L2-033`, `L2-035`, `L2-038`, `L2-040`, `L2-041`, `L2-042`, `L2-043`, `L2-044`, `L2-045`, `L2-046`, `L2-047`, `L2-048`, `L2-049`, `L2-050`, `L2-051`, `L2-059`, `L2-063`, `L2-064` |
| One dollar buys (`one-dollar`) | [✅](pages/one-dollar/default.html) | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/one-dollar/counting.html) | [✅](pages/one-dollar/one-offer.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-002`, `L2-009`, `L2-029`, `L2-049`, `L2-062` |
| Water price leaderboard (`leaderboard`) | [✅](pages/leaderboard/default.html) | [✅](pages/leaderboard/loading.html) | [✅](pages/leaderboard/empty.html) | [✅](pages/leaderboard/error.html) | [✅](pages/leaderboard/unit-bottle.html) | [✅](pages/leaderboard/unit-case.html) |  |  |  |  |  |  |  |  |  | [✅](pages/leaderboard/no-results.html) |  |  |  |  |  | [✅](pages/leaderboard/sort-score.html) | [✅](pages/leaderboard/sort-near.html) | [✅](pages/leaderboard/filtered.html) | [✅](pages/leaderboard/no-results-two.html) | [✅](pages/leaderboard/row-open.html) | [✅](pages/leaderboard/shelf-row-open.html) | [✅](pages/leaderboard/all-shown.html) | [✅](pages/leaderboard/lapsed-hidden.html) | [✅](pages/leaderboard/lapsed-shown.html) | [✅](pages/leaderboard/starting-soon.html) | [✅](pages/leaderboard/empty-lapsed-shown.html) | [✅](pages/leaderboard/focus-rings.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-005`, `L2-006`, `L2-007`, `L2-008`, `L2-009`, `L2-015`, `L2-016`, `L2-017`, `L2-018`, `L2-029`, `L2-030`, `L2-032`, `L2-033`, `L2-035`, `L2-044`, `L2-045` |
| Store radar (`radar`) | [✅](pages/radar/default.html) | [✅](pages/radar/loading.html) | ➖ | [✅](pages/radar/error.html) | [✅](pages/radar/unit-bottle.html) | [✅](pages/radar/unit-case.html) |  |  |  | [✅](pages/radar/no-current-deal.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/radar/focus-rings.html) | [✅](pages/radar/all-stores.html) | [✅](pages/radar/how-to-read.html) | [✅](pages/radar/pin-selected.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-007`, `L2-019`, `L2-022`, `L2-023`, `L2-029`, `L2-035`, `L2-047` |
| Truth Calculator (`calculator`) | [✅](pages/calculator/default.html) | ➖ | ➖ | [✅](pages/calculator/error.html) |  |  |  |  |  | [✅](pages/calculator/no-current-deal.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/calculator/reset.html) | [✅](pages/calculator/result-more.html) | [✅](pages/calculator/result-less.html) | [✅](pages/calculator/result-same.html) | [✅](pages/calculator/result-cans.html) | [✅](pages/calculator/total-volume.html) | [✅](pages/calculator/invalid.html) | [✅](pages/calculator/invalid-comma.html) | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-009`, `L2-010`, `L2-011` |
| Compare deals (`compare`) | [✅](pages/compare/default.html) | [✅](pages/compare/loading.html) | [✅](pages/compare/empty.html) | [✅](pages/compare/error.html) | [✅](pages/compare/unit-bottle.html) | [✅](pages/compare/unit-case.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/compare/two.html) | [✅](pages/compare/one.html) | [✅](pages/compare/shelf-price.html) | [✅](pages/compare/mixed.html) | [✅](pages/compare/no-size.html) | [✅](pages/compare/no-winner.html) | [✅](pages/compare/expired.html) | [✅](pages/compare/removed.html) | [✅](pages/compare/cleared.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-024`, `L2-025`, `L2-029`, `L2-030`, `L2-041`, `L2-043`, `L2-044`, `L2-046` |
| La Mia Lista (`lista`) | [✅](pages/lista/default.html) | [✅](pages/lista/loading.html) | [✅](pages/lista/empty.html) | [✅](pages/lista/error.html) | [✅](pages/lista/unit-bottle.html) | [✅](pages/lista/unit-case.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/lista/removed.html) |  | [✅](pages/lista/lapsed.html) | [✅](pages/lista/both-kinds.html) | [✅](pages/lista/unlisted.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-008`, `L2-026`, `L2-030`, `L2-039`, `L2-040`, `L2-041`, `L2-043`, `L2-046` |
| Deal card (`deal`) | [✅](pages/deal/default.html) | [✅](pages/deal/loading.html) | ➖ | [✅](pages/deal/error.html) | [✅](pages/deal/unit-bottle.html) | [✅](pages/deal/unit-case.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/deal/shelf-price.html) |  | [✅](pages/deal/no-size.html) |  | [✅](pages/deal/expired.html) |  |  |  |  |  | [✅](pages/deal/sparkling-cans.html) | [✅](pages/deal/stale.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-008`, `L2-022`, `L2-027`, `L2-029`, `L2-030`, `L2-037`, `L2-043`, `L2-046` |
| Guide (`guide`) | [✅](pages/guide/default.html) | [✅](pages/guide/loading.html) | ➖ | [✅](pages/guide/error.html) | [✅](pages/guide/unit-bottle.html) | [✅](pages/guide/unit-case.html) |  |  |  | [✅](pages/guide/no-current-deal.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/guide/topic-open.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-028`, `L2-029`, `L2-043`, `L2-046`, `L2-049` |
| Ask sorso (`chat`) | [✅](pages/chat/default.html) | [✅](pages/chat/loading.html) | ➖ | [✅](pages/chat/error.html) |  | [✅](pages/chat/unit-case.html) |  |  |  | [✅](pages/chat/no-current-deal.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/chat/shelf-price.html) |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/chat/draft.html) | [✅](pages/chat/thinking.html) | [✅](pages/chat/answered.html) | [✅](pages/chat/missing-source.html) | [✅](pages/chat/compared.html) | [✅](pages/chat/cases.html) | [✅](pages/chat/sparkling.html) | [✅](pages/chat/nothing-found.html) | [✅](pages/chat/store-hours.html) | [✅](pages/chat/missing-contact.html) | [✅](pages/chat/guide-answer.html) | [✅](pages/chat/judged.html) | [✅](pages/chat/excluded.html) | [✅](pages/chat/conversation.html) | [✅](pages/chat/checking.html) | [✅](pages/chat/downloading.html) | [✅](pages/chat/download-stopped.html) | [✅](pages/chat/on-device.html) | [✅](pages/chat/unavailable.html) | [✅](pages/chat/model-error.html) | [✅](pages/chat/catalog-error.html) |  |  | `L2-029`, `L2-033`, `L2-046`, `L2-055`, `L2-061` |
| Not found (`not-found`) | [✅](pages/not-found/default.html) | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/not-found/store.html) | [✅](pages/not-found/offer.html) | `L2-020`, `L2-027`, `L2-037`, `L2-056` |

### Dialogs

| Screen | default | busy | invalid | selected | no-results | sparkling | not-rated | no-size | expired | last-day | freshco | metro | loblaws | no-frills | superstore | walmart | no-price | missing-contact | lapsed | unit-case | shelf-price | size-range | flyer-dates | failed | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Filters (`filters`) | [✅](dialogs/filters/default.html) | ➖ | ➖ | [✅](dialogs/filters/selected.html) | [✅](dialogs/filters/no-results.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-016`, `L2-018`, `L2-047`, `L2-051` |
| How this is scored (`score`) | [✅](dialogs/score/default.html) | ➖ | ➖ |  |  | [✅](dialogs/score/sparkling.html) | [✅](dialogs/score/not-rated.html) | [✅](dialogs/score/no-size.html) | [✅](dialogs/score/expired.html) | [✅](dialogs/score/last-day.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-012`, `L2-013`, `L2-014`, `L2-015` |
| Store details (`dossier`) | [✅](dialogs/dossier/default.html) | ➖ | ➖ |  |  |  |  |  |  |  | [✅](dialogs/dossier/freshco.html) | [✅](dialogs/dossier/metro.html) | [✅](dialogs/dossier/loblaws.html) | [✅](dialogs/dossier/no-frills.html) | [✅](dialogs/dossier/superstore.html) | [✅](dialogs/dossier/walmart.html) | [✅](dialogs/dossier/no-price.html) | [✅](dialogs/dossier/missing-contact.html) | [✅](dialogs/dossier/lapsed.html) | [✅](dialogs/dossier/unit-case.html) |  |  |  |  | `L2-020`, `L2-021`, `L2-022`, `L2-023`, `L2-029`, `L2-033`, `L2-035` |
| Where this price came from (`proof`) | [✅](dialogs/proof/default.html) | ➖ | ➖ |  |  |  |  | [✅](dialogs/proof/no-size.html) | [✅](dialogs/proof/expired.html) |  |  |  |  |  |  |  |  |  |  |  | [✅](dialogs/proof/shelf-price.html) | [✅](dialogs/proof/size-range.html) | [✅](dialogs/proof/flyer-dates.html) |  | `L2-009`, `L2-029`, `L2-030`, `L2-033`, `L2-035` |
| Copy this deal (`copy-deal`) | [✅](dialogs/copy-deal/default.html) | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](dialogs/copy-deal/shelf-price.html) |  |  | [✅](dialogs/copy-deal/failed.html) | `L2-027`, `L2-029` |

### Notifications

| Screen | info | success | warning | danger | compare-added | copied | undo | list-full | unsaved | storage-reset | dropped-offer | invalid-record | stacked | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Toasts (`toast`) | [✅](notifications/toast/info.html) | [✅](notifications/toast/success.html) | [✅](notifications/toast/warning.html) | ➖ | [✅](notifications/toast/compare-added.html) | [✅](notifications/toast/copied.html) | [✅](notifications/toast/undo.html) | [✅](notifications/toast/list-full.html) |  |  |  |  |  | `L2-024`, `L2-026`, `L2-027`, `L2-046`, `L2-064` |
| Page notices (`banner`) | [✅](notifications/banner/info.html) | ➖ | [✅](notifications/banner/warning.html) | ➖ |  |  |  |  | [✅](notifications/banner/unsaved.html) | [✅](notifications/banner/storage-reset.html) | [✅](notifications/banner/dropped-offer.html) | [✅](notifications/banner/invalid-record.html) | [✅](notifications/banner/stacked.html) | `L2-030`, `L2-040`, `L2-041`, `L2-045`, `L2-046`, `L2-064` |

<!-- coverage:end -->
