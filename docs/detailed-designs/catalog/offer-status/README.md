# Flyer windows, staleness and Toronto time

## Overview

A flyer price applies for a few days and then ends. This feature decides, for one instant, whether an offer applies. Every other feature reads that decision instead of comparing dates itself.

**window** — inclusive first and last calendar days on which a flyer price applies

**age** — whole Toronto calendar days since the offer was checked

**current offer** — offer whose status is `active` or `endsToday`

**stale offer** — offer without a window that was checked more than 7 days ago

All days are Toronto calendar days, whatever the time zone of the device. Daylight saving time shifts the instant at which a day starts, and the calculation follows it.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `offerStatus` | `domain/offer-status.ts` | Gives the `OfferStatus` of one offer at one instant |
| `isCurrent` | `domain/offer-status.ts` | True for `active` and `endsToday` |
| `torontoDate`, `torontoInstant` | `domain/offer-status.ts` | Convert between an instant and a Toronto calendar day |
| `statusCounts` | `domain/offer-status.ts` | Counts offers by status for the interface and the validate command |
| `isCatalogStale` | `domain/offer-status.ts` | True when nothing is current or the check is more than 7 days old |
| `TimeStore` | `time/time-store.ts` | Publishes the clock as two signals |
| `CLOCK` | `time/clock.ts` | Injection token that a test replaces |

### Rules

- For flyers older than seven days, a collapsed row gives the check date including the year and the number of days since the check. The window still decides whether the flyer is current.
- A new shelf observation replaces the old check time. The board and the median use the same status, including the last second of day seven.
- The leaderboard puts upcoming flyers behind a counted disclosure. Opening it shows “Starting soon” and the first day beside each price. Current ranks, scores, water levels, the winner and the usual price all ignore those rows.
- At Toronto midnight the same clock tick removes newly expired and stale prices from the current results and adds them to the collapsed list. The page stays open.
| Status | Condition |
|---|---|
| `upcoming` | Today is before the first day |
| `active` | Today is within the window and is not the last day; or the offer has no window and its age is 7 days or less |
| `endsToday` | Today is the last day |
| `expired` | Today is after the last day |
| `stale` | The offer has no window and its age is more than 7 days |

- `offerStatus` uses the later of the device clock and `verifiedAt` as the current time. A slow device clock therefore cannot make a price look newer.
- `expiresAt` is midnight in Toronto after the last day, or after the seventh day of age for an offer without a window.
- `remembered` caches time zone answers up to 200 entries, because the time zone database is slow on a phone.

### Data and state

`TimeStore` ticks every second. `now` moves on each tick and serves only the countdown. `asOf` moves at Toronto midnight, or when the clock is set back, so lists recalculate only when a status can change. A tick also runs when a hidden tab becomes visible.

### Failure handling

The functions accept only offers that passed validation, so they define no error result. A clock behind the check time falls back to the check time, as `L2-032` requires.

### Dependencies

[Catalog validation](../catalog-validation/README.md) guarantees dates in `YYYY-MM-DD` form and windows in order.

### Test strategy

`offer-status.spec.ts` checks the exact seconds on both sides of Toronto midnight in winter and on the 23-hour day of March 14, 2027.

`domain.spec.ts` covers the instant at which the best buy lapses. `journeys.spec.ts` covers a lapsed flyer at `2026-12-31` and the notice at `2027-01-05`.

`dated-offers.spec.ts` checks one instant during the final minute of Dec 30 in browsers set to Toronto, Tokyo, UTC and Vancouver. It compares the same status, savings, countdown and winner to the fixture expectations in every zone.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-032` | `L1-010` | Window dates are inclusive calendar dates in `America/Toronto` (A-04). An offer is **upcoming** before 00:00 on its first day, **active** from then, **ends today** during its last day, and **expired** from 00:00 on the next day. Daylight saving time applies. |
| `L2-033` | `L1-010` | `age` is the number of Toronto calendar days since the offer was checked. An offer with no window is current while `age ≤ 7` and stale after (A-03). |

## Diagrams

### System context

The shopper sees only prices that apply now; the flyer listings supply the dates.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The status functions run inside the application and also inside the catalog tools, so both reach the same answer.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`TimeStore` supplies the instant, and the pure functions turn it into a status for each consumer.

![C4 component view for offer status](diagrams/c4-component.png)

### Class structure

`OfferStatus` is a value derived from a `Dated` offer and an instant; it is never stored.

![Class diagram for offer status](diagrams/class-structure.png)

### Behaviour — decide one status

The later of the device clock and the check time becomes the current time before any day is compared.

![Sequence diagram: decide one status](diagrams/sequence-evaluate.png)

### Behaviour — an open page passes midnight

One signal moves at midnight, and every computed list that reads it follows without a reload.

![Sequence diagram: an open page passes midnight](diagrams/sequence-midnight.png)
