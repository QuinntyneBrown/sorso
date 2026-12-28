# Buyer's guide, provenance and stale warnings

## Overview

A shopper acts on a price only when its origin is clear. This feature shows when and where each price was checked, warns when prices are old, and explains kinds of water and pack sizes in a short guide.

**proof** — dialog that shows the advertised price, the sum behind the unit price, the check date and the source

**provenance** — check date and source link of an offer

**stale catalog** — catalog that holds no current offer, or whose last check is more than 7 days old

**topic** — headed part of the guide with its own address fragment

The guide makes no promise about stock. A line about prices always has the date of the check.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `PriceSourceStore` | `price-source/price-source-store.ts` | Holds the offer whose proof is open |
| `ProofButton` | `proof-button/proof-button.ts` | Opens the proof from any view |
| `PriceSource` | `price-source/price-source.ts` | The proof dialog, one for the whole site |
| `NoticeArea` | `notice-area/notice-area.ts` | Persistent notice for a stale catalog |
| `GuidePage` | `guide-page/guide-page.ts` | Topics, availability lines and pack prices |
| `TOPICS`, `AT_HOME` | `guide-page/guide.content.ts` | Original copy with named sources |
| `PackChart` | `pack-chart/pack-chart.ts` | Lowest flyer price for each kind of pack |

### Rules

- Follow two same-store records through comparison, the leaderboard and the dossier. Follow the sparkling selection into its card and the saved ticket. Each source must name the right product, retain the check date and link to its own listing.
- Use the Toronto calendar for dated comparison recommendations, just as for the corresponding proof column.
- A highlighted winning flyer and a lower shelf observation at the same location keep independent verification dates and links.
- On the radar, link the lowest offer in each priced store row directly to its source, beside its own Toronto check date. Do not borrow a link from another offer at that store.
- A receipt has one outbound action, bound to the selected record’s HTTPS listing, with an offer-specific name and both opener and referrer suppressed. Without a safe URL, retain the check date and remove the link. Test the real tab navigation with a local response for the exact expected listing.
- Show the explicit chain-only warning before the receipt, with the listing caveat inside it. For an unknown size, retain the advertised text and replace the calculation with an explanation. For a pack range, show both volumes and divide by the smaller one.
- Proof uses a paper receipt inside the native dialog. Head it with the advertised sticker price and exact unit even when the shopper chose a comparison unit. Follow with the advertised pack and validity, arithmetic per litre using the smaller known volume, then the Toronto check date and source. Keep the source action and Close reachable by keyboard.
- Retry replaces the failed price area and restores focus to the guide title. It preserves the topics a shopper has opened and leaves static advice available throughout.
- The [Health Canada guidance](https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/information-product/frequently-asked-questions-about-bottled-water.html) covers water kinds, labels, storage and emergency stock. [Peel Region](https://www.peelregion.ca/water/drinking-water/water-quality/water-quality-reports) covers local test results. Neither establishes a cheapest tap-water price.
- On phones, place each pack source on its own line with a 44px target and space to focus it clear of the tab bar.
- For each pack and availability line, compare exact price fractions and break a tie by shorter drive then offer id. Use the listed pack description, the Toronto date of that specific check, membership terms, flyer end and original URL. No current example means no suggested size or source.
- For each topic, date the count using the earliest and latest Toronto check dates of the current matching offers. Name only the selected flyer product and store, with its source and any member condition. When there are no matches, omit the dates and product.
- A valid fragment opens the requested topic, including on a failed price load. Focus its visible fold button below 768px or its heading on wider screens, even when only the fragment changes.
- Below 768px each heading has a button controlling its topic body. Spring starts open. Keep expansion choices independent. From 768px show every body and the contents list, with plain headings.
- Use one ordered set of seven destinations for navigation and deep links. Keep `home` for household advice and `check` for checking prices, as in the mocks. Allow the earlier `verify` fragment to reach the same checking section. The five product topics used by chat keep their existing ids.
- The eighth Toronto day after the check triggers the warning on every route, even when a flyer is still running. If no offer remains current, show it immediately regardless of age.
- A lapsed badge belongs to one offer even if the same store has a current flyer. Use the final flyer date on “Expired” and the check date on “Stale”. Pair each badge with the warning icon and keep the list unranked.
- Every offer view has `verifiedOn`, a source link and a `ProofButton`. A missing source reads "No source link".
- The proof shows the caveat of a shelf price and states when the pack size was not given.
- `isCatalogStale` decides the persistent notice. The notice has no dismiss control, following decision D-04.
- The leaderboard keeps lapsed offers behind a control that states their number. Each shows an icon, a text badge and no score.
- A `Statement` about health, storage or regulation has a `Source` with a name and an address.
- `PackChart` uses current flyer prices in Mississauga only, and shows "No current price" for a kind without one.

### Data and state

The guide keeps per-topic expansion in memory. `PriceSourceStore.offerId` selects the price proof. `App` loads `PriceSource` when the id is first set, so no route waits for it. Availability lines are derived from the catalog, the clock and the unit.

### Failure handling

When the catalog fails to load, the guide text still renders and a retry is offered. A topic link such as `/guide#sizes` moves focus once the prices above it have taken their room.

### Dependencies

[Offer status](../../catalog/offer-status/README.md) decides what is lapsed. The [leaderboard](../../discovery/leaderboard-filters/README.md) lists expired and stale offers.

### Test strategy

`journeys.spec.ts` covers the notice at `2027-01-05`, its absence at `2026-12-31`, and an accessibility scan of the guide.

`guide.spec.ts` checks the contents order, keyboard operation, expansion state and the 768px switch.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-028` | `L1-008` | An original guide at `/guide` with these topics: Spring water, Purified water, Sparkling water, Store brands, Read the pack size, Once it is home, How we check. |
| `L2-029` | `L1-008` | Provenance on every offer. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-030` | `L1-008` | Stale and expired warnings. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

Source links lead to the listings that the maintainer read, and guide statements link to public bodies.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

Proof and guide text are part of the application; no external content is embedded.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

Any view opens a proof through `PriceSourceStore`, and `App` shows the single dialog.

![C4 component view for the guide and provenance](diagrams/c4-component.png)

### Class structure

`Topic` and `Statement` keep each factual sentence beside its source.

![Class diagram for the guide and provenance](diagrams/class-structure.png)

### Behaviour — open the proof of a price

One store and one dialog serve every view, and closing returns focus to the control that opened it.

![Sequence diagram: open the proof of a price](diagrams/sequence-proof.png)

### Behaviour — warn about an old check

The notice follows the clock and the catalog, so it appears and leaves without a reload.

![Sequence diagram: warn about an old check](diagrams/sequence-stale.png)
