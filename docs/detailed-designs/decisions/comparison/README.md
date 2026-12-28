# Side-by-side comparison

## Overview

A shopper who hesitates between two or three offers can place them side by side at `/compare`. The page lists the same facts for each offer and states which one costs less for the same amount of water.

**selection** — up to three offer ids marked for comparison, in the order they were marked

**call** — current flyer offer with the lowest cost for 24 × 500 mL, set against the next one

**suggestion** — unselected offer proposed on the page while there is room

The page never recommends a lapsed price or a shelf price. It may still show either, with its label.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `CompareStore` | `compare/compare-store.ts` | Holds the selection and enforces its limit |
| `CompareButton` | `compare-button/compare-button.ts` | Adds or removes one offer from any list |
| `ComparePage` | `compare-page/compare-page.ts` | Builds columns, call and suggestions |
| `ComparisonTable` | `comparison-table/comparison-table.ts` | One column for each offer and one row for each fact |
| `Verdict` | `verdict/verdict.ts` | Shows the call, or that no call is possible |
| `buildComparison`, `casePrice` | `domain/compare.ts` | Lowest cost and every offer at that cost |
| `call` | `domain/compare.ts` | Offer to take and the one it beats |

### Rules

- For a flyer winner, format the verification instant as a Toronto date before shortening it. The recommendation and the source column must show the same local day regardless of the offset in the catalog.
- Reuse the qualified display name once when composing each comparison column or price difference. Use the same store when opening the score explanation.
- For fewer than two current prices, use the affected stores and their validity labels to explain why there is no winner. Only current prices can receive recommendation styling. A future price says “Upcoming” and shows its start date.
- Where a listing has no size, spell out why there is no water level and use “Not published” in both price rows. If fewer than two comparable sizes are available, explain the missing pack size in the verdict.
- When a current shelf price is lowest or tied for lowest among comparable current offers, name the store to call first. Show any saving against the lowest flyer for 12 L conditionally, even if two flyers were selected.
- If any two columns mix still and sparkling water, explain that the drinks differ before considering a recommendation. Keep the lowest price in text, without styling it as the one to buy.
- Each column shows a vessel with a visible litre amount and equivalent count of 500 mL bottles. Expose both values in one accessible name. An unsized listing has no level and a plain explanation.
- Use all sized offers in the catalog to set the 94% scale for the comparison pictures. This keeps the same height when a column is added or removed. The count for an older price describes that price only and cannot make it current. Derive litres and bottles independently from the same exact fraction.
- The pack row uses the amount and pack as advertised, with “Listed” on a shelf observation. Unit changes update the selected comparison price only. The estimate, distance and dated source remain attached to their own offer.
- When a catalog loads, persist the surviving comparison ids in the same order. Report the number removed on this visit. Reloading the repaired selection must not repeat the warning.
- Describe the add button with the price as sold, pack, check date, source and the shelf caveat from that listing. The chosen unit applies only to the comparison figure.
- For fewer than three selections, lead with the still flyer winner and its lower or equal shelf observations, then other ranked flyers in price order. Exclude selected and non-current ids before limiting the list to five. A suggestion carries its own dated source and any qualification.
- A local edit or a storage event dismisses Undo for the old selection. A delayed callback also checks that the current selection is the one created by the removal before replacing it.
- Clearing the comparison offers the same single use of Undo as removing one column. Focus goes to the leaderboard link on clearing, then to the first restored column on Undo.
- After removal the next available control takes focus. A single Undo toast holds the previous ordered ids in memory until dismissed or the selection changes. Restoring the ids focuses the restored column if the comparison is still open.
- `COMPARE_LIMIT` is 3. `add` returns `added`, `present` or `full`, and a refusal keeps the stored order and announces “You can compare three offers. Remove one first.” until dismissed or a place opens.
- `buildComparison` marks every offer at the lowest whole-cent cost with “Lowest”, including all ties. The difference uses 12 L regardless of the selected display unit. A mark on a lapsed or unconfirmed price has that word beside it.
- `call` considers only current flyer prices with a volume. Equal costs go to the nearer store.
- `Not like for like` appears when the two offers differ in water or pack.
- Each value has its own row. At 360px, check each row against its store headings after the fonts load. Require three non-overlapping cells with matching top and bottom edges, each source visible and no page overflow.

### Data and state

`CompareStore` keeps ids only, under `sorso.v1.compare`. An effect drops ids that a loaded catalog does not hold and counts them in `dropped`, which `NoticeArea` reports. A failed load keeps the selection.

### Failure handling

No selection shows "Nothing to compare yet". One selected offer asks for one more. The empty prompt and its return link disappear after the first choice. The verdict replaces the single-offer prompt at two, and the suggestion list ends at three. A failed catalog load shows `LoadError`. After a removal, focus moves to the control that takes its place.

### Dependencies

[Il Sorso](../../pricing/il-sorso/README.md) scores the columns, and [device state](../../platform/resilience-notices/README.md) restores the selection. The [WebMCP](../../discovery/webmcp/README.md) tools reuse `buildComparison`.

### Test strategy

`domain.spec.ts` covers the case difference. `comparison.spec.ts` exercises mixed kinds, missing sizes, shelf checks and date boundaries, alongside the standard pair in `journeys.spec.ts`.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-024` | `L1-007` | Comparison selection. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-025` | `L1-007` | Comparison content. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

The comparison helps the shopper decide before the trip; each column links to its source.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The selection is kept in device storage as ids, and all facts come from the catalog.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

Any list changes `CompareStore` through `CompareButton`, and `ComparePage` turns the ids into columns.

![C4 component view for the comparison](diagrams/c4-component.png)

### Class structure

`Column` holds text that is ready to show, so `ComparisonTable` makes no decision.

![Class diagram for the comparison](diagrams/class-structure.png)

### Behaviour — select and compare

The store enforces the limit, and the page names a call only between current flyer prices.

![Sequence diagram: select and compare](diagrams/sequence-compare.png)

### Behaviour — remove and undo

The removal toast remembers the ordered selection. Undo returns each offer to its previous place.

![Sequence diagram: remove and undo](diagrams/sequence-remove.png)
