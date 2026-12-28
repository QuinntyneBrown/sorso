# Il Sorso score

## Overview

The lowest price is not always the best errand, because the store may be far away or the price may be old. Il Sorso combines price, distance and age of the check in one number from 0 to 100.

**kind** — still water, which is spring or purified, or sparkling water

**cohort** — all rankable offers of one kind

**component** — value from 0 to 100 for price (`P`), proximity (`D`) or freshness of the check (`F`)

Still and sparkling water are scored apart, so a score of one kind says nothing about the other. Taste is not scored.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `scoreAll` | `domain/il-sorso.ts` | Scores every rankable offer against its cohort |
| `distanceComponent`, `freshnessComponent` | `domain/il-sorso.ts` | `D` and `F` as exact fractions |
| `kindOf` | `domain/il-sorso.ts` | Still or sparkling |
| `notRatedReason` | `domain/il-sorso.ts` | Why an offer has no score, or `null` |
| `compareByValue` | `domain/il-sorso.ts` | Order by score with its tie-breaks |
| `WEIGHTS` | `domain/il-sorso.ts` | 60, 25 and 15 percent |
| `ScoreDialog` | `score-dialog/score-dialog.ts` | Explains one score or its absence |

### Rules

- For an unscored offer, use a Not rated heading followed by one sentence from the actual reason. Omit every meter, numeric component, total and weight, including when the status changes during the visit.
- The score uses the same native bottom sheet and centered dialog as All filters. Keep the close button reachable as explanations scroll. A 104px total sits above three text weights and values. Each decorative meter fills to the displayed component percentage and never substitutes for the number.
- State in each score breakdown that still and sparkling water are scored apart. Identify the water, store and cohort. Pair each weight with the corresponding component for this offer, rounded once to one decimal with trailing zero omitted.
| Component | Formula |
|---|---|
| `P` | `100 × (h + e ÷ 2) ÷ (n − 1)`; 50 when `n = 1` |
| `D` | `max(0, 100 × (1 − driving km ÷ 20))` |
| `F` | `max(0, 100 × (1 − age ÷ 7))` |
| Score | `0.60·P + 0.25·D + 0.15·F`, rounded half up once |

`n` is the cohort size, `h` counts offers at a higher whole-cent price, and `e` counts other offers at the same price.

- All arithmetic uses `bigint` fractions, so record order and device have no effect.
- `scoreAll` receives every listed offer. Filters and units never reach it.
- Equal scores order by exact price, driving distance, later check and offer id.

### Data and state

Scores are derived on each change of `TimeStore.asOf` and are never stored. `Score` keeps its components and `Cohort`, so the dialog explains the same values that produced the total.

### Failure handling

An offer that is expired, stale, upcoming, a shelf price or unsized has no score. The row reads "Not rated", and the dialog states the reason in one sentence from `NOT_RATED`.

### Dependencies

[Offer status](../../catalog/offer-status/README.md) gives `ageDays`, and [units](../units-calculator/README.md) give exact prices. [Catalog validation](../../catalog/catalog-validation/README.md) runs `scoreAll` to prove that each rankable offer receives a whole score.

### Test strategy

At one instant, read every ranked row in Toronto and Tokyo with the fixture in each input order. Match ids individually so a swapped pair cannot pass.

Exercise the visible Not rated control on a shelf price and an unsized flyer. Advance the fixture state to include future, expired and stale rows. Every explanation identifies the reason and omits the numeric total.

Open the breakdown for each kind and for an unscored offer. The dialog may tell shoppers to judge taste themselves. It makes no claim about taste or quality.

Compare both groups before and after switching units on the leaderboard. Filter to cans and check the three surviving scores again under a third unit.

With equal totals, arrange for each successive key to disagree with the preceding one. Repeat each sort from both initial orders and include a price difference below the displayed cent.

Verify all nine scores by offer id in both catalog orders, the two later still scores and one fixture example of each exclusion.

Check both sides of the 20 km and seven-day cutoffs, the worked 1.77 km example and the exact fraction remaining on day six.

Check each cohort against the fixture, including half credit for the two tied cans and a neutral price component for a singleton. Compare the Dec 31 results with and without the expired records.

`domain.spec.ts` covers separate cohorts and one worked score. `dated-offers.spec.ts` compares both still scores on Dec 30 across four browser time zones.

Separate score lists belong to the [leaderboard](../../discovery/leaderboard-filters/README.md) design.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-012` | `L1-004` | Offers are compared within one kind, still or sparkling. The cohort is every rankable offer of that kind. With `n` offers, `h` at a higher whole-cent price for 24 × 500 mL and `e` others at the same price: `P = 100 × (h + e ÷ 2) ÷ (n − 1)`. If `n = 1`, `P = 50`. |
| `L2-013` | `L1-004` | `D = max(0, 100 × (1 − driving km ÷ 20))`. `F = max(0, 100 × (1 − age ÷ 7))`, where `age` is whole Toronto calendar days since the offer was checked, never below 0. Taste is not scored (A-07). |
| `L2-014` | `L1-004` | `score = round-half-up(0.60·P + 0.25·D + 0.15·F)`, an integer from 0 to 100, from unrounded components. |
| `L2-015` | `L1-004` | Score explanation and tie-breaks. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

The score depends only on catalog facts and the date, so each shopper sees the same number.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The same scoring code runs in the application and in the catalog tools.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

Consumers pass all listed offers to `scoreAll`, and `ScoreDialog` explains one of the results.

![C4 component view for Il Sorso](diagrams/c4-component.png)

### Class structure

A `Score` keeps its three exact components beside the rounded total.

![Class diagram for Il Sorso](diagrams/class-structure.png)

### Behaviour — score and explain

The score is computed over all offers, and the dialog reads the components instead of computing them again.

![Sequence diagram: score and explain](diagrams/sequence-score.png)
