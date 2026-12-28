# Best Buy of the Week

## Overview

The home page opens with one answer: the lowest still water price on a current flyer in Mississauga. The answer carries its store, drive time, end date and source. It also names a lower shelf price when one exists.

**best buy** — current flyer price for still water with the lowest whole-cent price for 24 × 500 mL

**usual price** — median price per litre of all current still water with a known volume in Mississauga, shelf prices included

**saving** — gap between the usual price and the best buy, as a percentage of the usual price

**qualifying shelf price** — current still shelf price at or below the best buy in whole cents for 12 L, stated separately and never ranked

When no flyer price applies, the section states that there is no current deal and shows the last best buy struck through.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `Hero` | `hero/hero.ts` | Renders the `deal` or `lapsed` view |
| `Countdown` | `countdown/countdown.ts` | Shows the time left; the only part that changes each minute |
| `selectHero` | `domain/hero.ts` | Selects the best buy, ties, saving and qualifying shelf prices |
| `stillWater` | `domain/hero.ts` | Current still flyer prices, cheapest first |
| `ScoreDialog` | `score-dialog/score-dialog.ts` | Explains the winner using the same breakdown as the board |
| `OneDollarBuys` | `one-dollar-buys/one-dollar-buys.ts` | Shows the flyer counts, dated sources and difference below the best buy |
| `dollarComparison` | `domain/one-dollar.ts` | The first two eligible still flyers, with their counts and the difference in tenths |
| `bottlesPerDollar`, `bottleTenths` | `domain/one-dollar.ts` | Exact 500 mL count per dollar and half-up rounding for display |
| `savingPercent` | `domain/hero.ts` | Saving to one decimal, rounded half up from exact fractions |
| `lastBest` | `domain/hero.ts` | Best buy on the day of the check, when it has since lapsed |
| `remaining` | `domain/countdown.ts` | Days, hours and minutes, never below one minute |
| `directionsUrls` | `domain/directions.ts` | Map links from `L5A 4E6` to the street address |

### Rules

- Keep the heading, full price scene and store between the header and the bottom navigation on first paint at 360×640 and 1280×720. Check both palettes after local fonts load.
- The line rises once per document for 1.5 seconds, including its small overshoot. A tap or pointer crossing the water starts a single damped ripple, with a small related tilt of the bottle. Stop rendering on completion, reduced motion or destruction. No preference is stored.
- With no current flyer, keep the old amount crossed out in the selected unit, identify the pack and source, and never show it as today’s price. The empty bottle is decorative. Keep separate ways to reach the current offers, check a sticker, call up past prices and ask in store.
- Below the price, announce a strictly lower shelf observation as a possibility. Link directly to a focusable explanation. Qualify every matching or cheaper shelf price and keep each source, proof, phone and store action with that observation. Show winner facts, savings, score and actions beside it on wide screens.
- Put the primary directions link and a shortcut to the price list beside the price on wide screens. Keep each in reach on phones. Group save, compare, store, Apple Maps and the shareable deal below. A list shortcut focuses the leaderboard even if used twice.
- Place the countdown immediately after the drive in the waterline text. Use a machine-readable end date and full words for the time remaining. On the last day say tonight with the date. Do not read the minute changes through a live region.
- Keep the store and its branch, product, labelled drive estimate, tied stores and any membership condition beside the waterline. Say how many 500 mL bottles the pack contains only when its advertised unit and exact volume agree. Otherwise use the original listing.
- Render the exact selected price once for assistive technology. Clip a decorative copy below the same crest, using the foam contrast pair. Size the scene with the viewport and let the unit, condition and store follow it in normal flow so longer wording has room.
- Measure the surface in CSS pixels. Use the same smooth path for the two clips and the crest. Refract the submerged copy about the waterline. Below 768px the bottle floats above the figures, except in a short landscape window where the unit moves beside the price.
- Copy just `bottle-tilted.webp` from the mock art into the built art directory. The two sides of the waterline reuse this same local asset. Count one copy in the initial transfer budget.
- At Toronto midnight the next time-store tick updates the eligible set. The winner, median and leaderboard follow that same change in the open document. A last partial minute rounds up.
- Before the last Toronto day, show days, hours and the end date. On that day use “Ends tonight” and the remaining hours and minutes. A whole hour includes zero minutes.
- The main directions link opens an isolated tab for the winning store. Save, compare, store details, deal card, proof and score must all address the same winning flyer or its store.
- The headline names the selected unit alongside its amount. Keep the advertised price, per-bottle cost, source, check date and estimated drive tied to the same flyer through each unit change.
- On the first day without a current still flyer, state the catalog check date and strike the former winner’s price. Revealing old offers focuses the list even if the board is still loading.
- When the winning flyer supplies member terms, display them verbatim immediately after its primary price and unit. The price refers to the terms with `aria-describedby`. Leave out both the flag and reference when no terms are given.
- The usual case amount and selected unit equivalent come from the same unrounded median. Selecting cases leaves the per-litre equivalent beside the case price.
- The winner’s score is computed with `scoreAll` over the unfiltered catalog. A button names its still-water group and opens `ScoreDialog` for the winner. Closing returns focus to that button.
- Each shelf note opens its own store via `injectOpenDossier`. Dismissing the dossier restores focus to the button that opened it.
- A shelf call link displays `Store.phone` as published. Its `tel:` URL uses those digits alone. Omit the action if the field has no digits.
- The best buy repeats a note for each qualifying shelf offer, naming the store, advertised pack, price, actual caveat and checked date. Its source and proof are the shelf offer’s own.
- `shelfPrices` keeps every current, eligible shelf price at or below the winner in case cents. The cheapest is first, with the same stable ordering as the flyer comparison. It never enters `alsoAt` or changes the flyer winner.
- `selectHero` admits an offer only when it is still water with a volume, is current, is on a flyer, and is sold at an open Mississauga store.
- `order` compares whole cents for 24 × 500 mL, then driving distance, store id and offer id. The input order of the catalog has no effect.
- `saving` is `null` with fewer than 3 prices in the median, or when the percentage prints as `0.0`.
- `OneDollarBuys` reads the catalog and `TimeStore.asOf`. `dollarComparison` takes the first two entries of `stillWater` and subtracts the exact counts before rounding. A single flyer has no comparison. An empty selection renders no section.
- Each bottle group names its count. An SVG clip keeps the last bottle full to the displayed fraction over a faint outline. A single flyer uses one group. On a phone the groups stack. On a wide, tall screen the captions sit beside the large count, above the bottles. Short screens keep captions below the bottles.
- As the row comes into view, the extra bottles drop one at a time. The visible count starts at the second price and lands on the exact rounded total. The accessible heading always gives the final number. A single flyer or a preference for reduced motion shows the result immediately, including when the preference changes mid-count. Start at 500ms, separate the drops by 340ms and allow 700ms for the last transition. If this would exceed five seconds, show the complete row and final count immediately.
- The other flyers at the same whole-cent price appear in `alsoAt`. Show each other chain once, omitting the winning store and all shelf observations.

### Data and state

`Hero` holds no state. It derives its views from the `catalog` input, `TimeStore.asOf` and `UnitStore.unit`. `Countdown` alone reads `TimeStore.now`.

### Failure handling

`lapsed` replaces `deal` when `selectHero` returns `null`. Its controls emit `revealLapsed` and `checkSticker`, and `Home` opens the lapsed list or the calculator. An unexpected error stays inside the `@boundary` block around the section, which then shows `SectionError`.

### Dependencies

[Offer status](../../catalog/offer-status/README.md), [units](../../pricing/units-calculator/README.md) and [Il Sorso](../../pricing/il-sorso/README.md) supply status, exact prices and the still or sparkling kind.

### Test strategy

`domain.spec.ts` covers selection, the shelf price and the lapse. `hero.spec.ts` checks shelf ties, the minimum sample for savings and nonpositive savings. `best-buy.spec.ts` checks flyer facts, actions, member terms and the lapsed view. It loads the full fixture and smaller sets to verify both the saving and the removal of the whole claim when the sample is too small or there is no saving.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-001` | `L1-001` | The best buy is the rankable still water offer, at an open Mississauga store, with the lowest price for 24 × 500 mL in whole cents. Ties break by shortest driving distance, then store id, then offer id, ascending by code point (A-01). |
| `L2-002` | `L1-001` | Best buy content. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-003` | `L1-001` | The saving is `(median − best buy) ÷ median × 100`. The median covers every current still water offer with a known volume in Mississauga, shelf prices included (A-02). With an even count it is the mean of the two middle values. It is rounded half-up to one decimal only for display. |
| `L2-004` | `L1-001` | Flyer countdown. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-062` | `L1-001` | A comparison of how many 500 mL bottles one dollar buys at the best buy and at the next still water flyer price. |

## Diagrams

### System context

The best buy answers the first question of the shopper and links out only to its source and to directions.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The section reads the catalog that the static host serves; no other container takes part.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`Home` passes the catalog to `Hero`, which calls the pure selection functions. `Home` defers `OneDollarBuys` until after the initial render.

![C4 component view for Best Buy of the Week](diagrams/c4-component.png)

### Class structure

`HeroSelection` groups `Listed` entries with an optional `Saving`. `OneDollarBuys` reads the same eligible offers.

![Class diagram for Best Buy of the Week](diagrams/class-structure.png)

### Behaviour — show the best buy

`selectHero` separates the ranked choice from the shelf price that is only pointed out.

![Sequence diagram: show the best buy](diagrams/sequence-select.png)

### Behaviour — show what one dollar buys

The section uses flyer prices only, and it is absent when no still offer is rankable.

![Sequence diagram: show what one dollar buys](diagrams/sequence-one-dollar.png)
