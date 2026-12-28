# Water price leaderboard, filters and sorting

## Overview

The leaderboard lists every water offer in the catalog so that a shopper can look past the best buy. It ranks the offers that can be compared fairly and states why the others have no rank.

**ranked offer** — current flyer price with a known volume

**unranked offer** — current offer that is a shelf price or has no volume

**lapsed offer** — expired or stale offer, hidden until the shopper asks for it

**competition ranking** — ranking in which equal prices share a rank and the next rank skips by the number tied

**quick filter** — one-tap shortcut to an ordinary filter on a narrow screen

Stores with no current price appear in their own list with the reason, so a gap in the data is visible.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `Leaderboard` | `leaderboard/leaderboard.ts` | Holds `filters`, `sort`, `showLapsed` and `showUpcoming`; derives every list |
| `waterLevels` | `domain/one-dollar.ts` | Bottle tenths and fill percentages, keyed by offer id |
| `OfferRow` | `offer-row/offer-row.ts` | One offer with an expandable detail |
| `offerView` | `offer-row/offer-view.ts` | Builds the text of one offer from the catalog |
| `FilterSentence` | `filter-sentence/filter-sentence.ts` | Four inline filters and sort from 768px |
| `FilterRibbon` | `filter-ribbon/filter-ribbon.ts` | The six filters with counts |
| `FilterDock` | `filter-dock/filter-dock.ts` | Quick filters, sort and the way into the sheet below 768px |
| `FilterSheet` | `filter-sheet/filter-sheet.ts` | Modal dialog holding the same `FilterRibbon` |
| `ActiveFilters` | `active-filters/active-filters.ts` | One removable chip for each filter that is on |
| `NoMatches` | `no-matches/no-matches.ts` | Names the filters and offers ways back |
| `UnpricedStores` | `unpriced-stores/unpriced-stores.ts` | Checked stores without a current price |
| `board`, `place`, `unpricedStores`, `storeCounts` | `domain/leaderboard.ts` | Split, rank and count |
| `matches`, `applyFilters`, `activeFilters`, `filterRecoveries`, `optionCounts` | `domain/filters.ts` | Filter rules and counts |
| `sortRanked`, `tiedUnder` | `domain/sort.ts` | The three orders and their ties |

### Rules

- Resolve a filter removal by its key against the latest selected filters. A chip rendered before the final checkbox change must preserve that last selection.
- When a sheet closes, only restore the opener if the shopper has not already moved focus to a new control by the next render.
- Crossing the 768px breakpoint swaps the controls while retaining filters and sort. If a focused field or the dialog opener becomes hidden, focus the visible All filters button. Keep the current checkbox focused when resizing with the dialog open.
- The sentence ends with a native sort control followed by All filters. Both desktop and phone read and write the same sort. Open the full filters for store and label choices and for multiple selections. Change filters uses the same dialog at every width.
- The next two sentence controls are pack and maximum driving distance. A multi-pack choice reads as the number of packs. Counts, disabled zero choices, inclusive 2, 5 and 10 km limits, and clearing a single filter work as in the full filters.
- From 768px the inline sentence begins with water kind and brand, using the same current-offer counts and selections as the full filters. Multiple brands show their count. A single choice replaces that set and any brand clears it while keeping every other choice.
- When nothing matches, each recovery action names the filters, count and lowest amount. Its description gives the store, distance, qualifications and verification with a separate source link. Keep both Clear filters and Change filters. If the opener disappears, focus returns to the results heading.
- Filters in use groups the named remove buttons on the board and in the dialog. Focus stays in the same position or falls back to the last choice. Removing the final filter focuses the results heading or the dialog close button. An empty group leaves no vertical gap.
- At 768px and wider, All filters opens the same form as a centered dialog, up to 620px wide, with two checkbox columns. Escape keeps current selections. Closing returns focus to the persistent opener and clearing inside the dialog moves focus to Close.
- Use a native sheet on phones. Give the two multiple-selection groups real checkboxes and live counts. Four labelled selects complete the choices. Changes apply immediately, including the count on the closing button. Keep the actions reachable while the body scrolls.
- Below 768px put a horizontally scrollable set of shortcut chips above three sort buttons and All filters, which states how many choices are active. Anchor these controls to the leaderboard above the phone tabs. Release them at short heights. Keep focus within reach without widening the page.
- Reject closed stores and their offers before computing counts, choices, pins or rankings. Mark a regional store in its name, including the accessible name of the control that opens it. Keep audit notes without a measured branch in the radar explanation alone.
- For a store without a current price, keep its dossier link in driving order and use the check date and source of the same observation that supplied the reason. For equal dates prefer an available source, then select the first in ordinary price order. Use the store check only when no observation exists. Keep any historical audit text behind a disclosure so it cannot be read as the current price.
- Place the dated flag next to the pack for any inactive price. Lapsed offers have a solid warning border, icon, past date and struck price. Upcoming offers show a dashed start date. Give each group its own heading and associate its disclosure with its list.
- Lead the unranked list with a plain explanation of chain prices and missing sizes. Keep a dated flag beside each current shelf pack. Separately flag missing pack sizes even if a dated flyer also carries a warning. Preserve the source and score explanation.
- Pair the advertised pack, bottles per dollar and estimated drive in a definition list. Keep verification, source, selected amount and membership terms with the expanded offer. Each action refers to that offer. Restore focus to the exact control that opened a score or store dialog.
- Under 768px keep one full-width offer per line. Set the amount beside the store, give the product its full published name and allow the pack, caveats and dated source to wrap under it. Reserve room beside the evidence for a separate disclosure target.
- Use five tracks for rank, store and pack, source and status, amount and disclosure at tablet and desktop sizes. The first ranked result keeps a round marker and a deeper channel. Only the store opens its dossier. Keep the source, proof, score and disclosure as independent targets.
- Introduce the leaderboard with the display heading and the water-level key. The status beside the controls announces all matches by rank and current unit. Count the stores by city across the published catalog, independently of the filters.
- Announce the new sort order in English, with the name Il Sorso in an Italian span. Keep the region empty on arrival.
- Selections in one group form a union. Apply the other groups to that union and show every remaining offer when any choice is active.
- Two offers can share a rank. Expand, save, compare and deal actions resolve by offer id. Keep the store and score buttons available when the row is open.
- Distinguish no current offers from no matches by checking the entire current set first. Show the last check instead of a zero tally and keep the counted control for old offers. If some prices are still upcoming, avoid implying that all have expired.
- Start the unfiltered unranked list with two offers and keep any further shelf observation at or below the best flyer in whole case cents. Show the full count only if the button can reveal more. Move focus to the first new store. Revealing one list leaves the other intact. Applying filters temporarily removes the limits. Clearing filters restores each list’s prior expansion.
- With no filters, initially show five ranked offers in price or road-distance order. A button names the full count. Activating it reveals the rest and focuses the first new store control. Filtered results and score groups remain complete. Keep all ranks and counts based on the full matching set.
- When price filters hide every original rank one, the first remaining ranked price sets the 85% reference. Cap all rows on the same scale at 97% of the available width. Derive each share from exact counts, never a rounded percentage. Other sort orders and a reset restore the common catalog scale.
- `Leaderboard` computes the current levels once per catalog or date. `OfferRow` renders a labelled water channel below the facts and repeats the 500 mL equivalent as text in expanded details. Unknown sizes and inactive prices have no channel. Reduced motion shows the final width immediately.
- Current sized rows share a water scale independent of rank. The largest exact count of 500 mL bottles per dollar fills 94% of its channel, even when that price is a shelf observation. Round the ratio to a whole percentage only after division. Round the count separately from the same fraction.
- An unsized row keeps the advertised amount and “as sold” in all three unit modes. The missing size stays visible. It gets no converted amount, rank or numeric score.
- Keep the shelf warning, the listing’s own caveat and the range used for the price visible before expansion. The price uses the smaller volume. Expanding the row leaves the note in place without repeating it.
- One selected amount and unit feed the visible row label, the same label read aloud, expanded details and the dossier. Keep the price as sold unchanged and avoid a second case equivalent in case mode.
- In expanded details use the same store’s published minimum and maximum drive minutes with its road distance. Label the range as an estimate. A missing range fails the store check in `parseCatalog` and removes its offers before ranking.
- Put the advertised amount and its exact pack description on the pack line with the brand and kind, even on a collapsed phone row. Keep the selected unit price independent. A larger screen may add the case equivalent when it differs from the advertised pack.
- By score, the leaderboard groups ordered offers by water kind and calls `place` separately for each. Each visible group starts at rank one and has a named list and heading. Empty groups stay hidden. By price and distance there is one list.
- For an empty result, `filterRecoveries` tests each individual removal on the current offers. Only when none works does it try unordered pairs. It keeps the remaining filters, count and lowest offer for every successful change. The lowest price may be a shelf price and still carries its warning.
- Store choices include every published store in order of driving distance. A store without a current offer stays in the list with a disabled zero count. Other filters leave the store selection intact.
- The full filters and quick choices read the same `DISTANCES` list. D-02 allows 2, 5 or 10 km by road, or any distance.
- `board` ranks by whole cents for 24 × 500 mL through `caseCents`. `isShelfPrice` offers and unsized offers go to `unranked`.
- `Filters` holds sets for `brand` and `pack`, and one value each for `label`, `kind`, `maxKm` and `store`. Choices within a set combine with OR, and filters combine with AND.
- An offer with label `unspecified` matches neither the store brand choice nor the national brand choice. For an unnamed brand, use its explicit label if one was recorded.
- `Sort` is `price`, `value` or `drive`. `sortRanked` compares exact prices before any unit formatting. Equal prices use shorter distance, then higher score, then ascending offer ID. Drive order uses the measured road distance, then exact price and offer ID. Unranked offers follow in every order. Sorting preserves the filters.
- `optionCounts` counts current offers for each choice. A count of zero disables the choice.

### Data and state

Filters and sort live in signals of `Leaderboard` and are never stored. `everything` sorts once. A filter hides rows instead of removing them, so no row is drawn again when a filter changes.

Rows are drawn two at a time after the best buy is painted. `complete` turns true once all are present. A list of more than 100 ranked offers marks its later rows with `ledger__row--far`.

### Failure handling

`noMatches` turns true when filters leave no offer. `ways` offers single removals or, when none works, pairs. Each action states the choices, resulting count and lowest price in the selected unit. Taking one applies both changes together and focuses the results heading. `Clear filters` restores all offers and moves focus to the results heading.

### Dependencies

[Offer status](../../catalog/offer-status/README.md), [units](../../pricing/units-calculator/README.md) and [Il Sorso](../../pricing/il-sorso/README.md) feed each row. The dossier belongs to the [radar and dossier](../../stores/radar-dossier/README.md) design.

### Test strategy

`domain.spec.ts` covers ranking, ties and filters. `journeys.spec.ts` covers counts, filtering to no match and recovery. The 100 ms limit of `L2-016` has no automated test.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-005` | `L1-002` | Leaderboard coverage and stores with no price. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-006` | `L1-002` | Rankable offers are ranked by price for 24 × 500 mL in whole cents. Equal prices share a rank and the next rank skips by the number tied (A-05). Shelf prices and unsized offers follow under "Listed, not ranked". |
| `L2-007` | `L1-002` | Store list integrity. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-016` | `L1-005` | Choices within brand or pack combine with OR. Different filters combine with AND. ([L2.md](../../../specs/L2.md) holds the table that goes with this text.) |
| `L2-017` | `L1-005` | Choices: **cheapest first** (default), **best score first** (L2-015) and **closest first** (driving distance, then price, then offer id). |
| `L2-018` | `L1-005` | The leaderboard states the main filters as a sentence: "Show [every water] from [any brand] in [any pack] within [any distance], [cheapest first]." "All filters" opens the full set. |

## Diagrams

### System context

The shopper narrows the list, and each row links to the listing that its price came from.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

Filtering and sorting run in the application on the loaded catalog, with no request.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`Leaderboard` owns the state; the filter components change it through two-way models, and the pure functions derive the rows.

![C4 component view for the leaderboard and filters](diagrams/c4-component.png)

### Class structure

A `Placed` row keeps its place in the list when a filter hides it, and its rank is then `null`.

![Class diagram for the leaderboard and filters](diagrams/class-structure.png)

### Behaviour — filter to no match and recover

A change of filter hides rows and updates one announced count. Letting one filter go moves focus to the results heading.

![Sequence diagram: filter to no match and recover](diagrams/sequence-filter.png)

### Behaviour — change the order

Sorting reorders ranked offers only, and the unranked list keeps its place after them.

![Sequence diagram: change the order](diagrams/sequence-sort.png)
