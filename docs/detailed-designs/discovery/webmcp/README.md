# Tools for browser assistants (WebMCP)

## Overview

Some browsers let an assistant call tools that a page declares. This feature declares three tools so that an assistant can search, compare and save water offers without reading the screen.

**WebMCP** — experimental browser interface through which a page registers tools for an assistant

**read tool** — tool that returns catalog facts and changes nothing

**approval** — explicit answer of the shopper to a browser confirmation that names one offer

The tools are an addition. A browser without the interface, or one that refuses a tool, still runs the whole site.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `registerWaterTools` | `webmcp/water-tools.ts` | Registers the three tools at start through `declareExperimentalWebMcpTool` |
| `searchPage` | `webmcp/water-tools.ts` | Checks arguments and returns one ordered page of ranked offers |
| `waterReads` | `webmcp/water-tools.ts` | The two read tools, also called by the chat |
| `ShortlistStore` | `shortlist/shortlist-store.ts` | Receives an approved offer |

### Interfaces

| Tool | Arguments | Success | Other results |
|---|---|---|---|
| `search_water_offers` | `brand`, `label`, `kind`, `water`, `pack`, `storeId`, `order`, `maxKm`, `offset`, `limit` | `ok` with `total`, `catalogStale` and `offers` | `invalid`, `loading`, `error` |
| `compare_water_offers` | `offerIds`, two or three distinct ids | `ok` with `offers` and `cheapestIds` | `invalid`, `unavailable`, `loading`, `error` |
| `save_water_offer` | `offerId` | `added`, `present` or `full` | `cancelled`, `invalid`, `unavailable`, `loading`, `error` |

### Rules

- Use the full branch name and its outside-Mississauga qualifier in each tool result and in the confirmation shown before a write. Do not alter offer IDs or distances.
- The approved add reads the latest saved ticket before checking duplicates and the 30-offer limit. A storage event can still be queued while the native confirmation blocks the page. Keep the order and dates of every existing entry.
- Each tool rejects an unknown argument name. `limit` is 1 to 10 and defaults to 5.
- `currentOffers` reads `CLOCK` and `CatalogRepository` on every call. A tool therefore works after a retry, and no lapsed offer is returned.
- Results contain ranked offers only, in leaderboard order. `order` set to `drive` sorts by driving distance and keeps the cheaper offer first at equal distance.
- `describe` returns CAD unit prices, condition, caveat, check date, source and expiry.
- `compare_water_offers` names every offer tied for the lowest whole-cent price for 24 × 500 mL.
- `save_water_offer` shows `window.confirm` with the product, store, price and conditions. It evaluates the offers again after the answer, because a flyer can end while the dialog is open.

### Failure handling

`declareExperimentalWebMcpTool` can reject. The rejection is caught for each tool, so the other tools and normal browsing continue. A cancelled or aborted approval returns `cancelled` and adds nothing.

### Security

Arguments are untrusted. Each field is checked for type and closed value before use, and no tool returns the saved list or any other device state. The two read tools carry `readOnlyHint`.

### Dependencies

[Leaderboard](../leaderboard-filters/README.md) supplies the order, [comparison](../../decisions/comparison/README.md) supplies `buildComparison`, and [La Mia Lista](../../decisions/lista-deal-card/README.md) stores an approved offer. [Ask sorso](../ask-sorso/README.md) is the second consumer of the read tools.

### Test strategy

The native dialog blocks the event loop. A test confirmation callback moves the clock to the exact expiry instant before it approves. The second offer read must refuse the now-expired flyer.

Hold the native confirmation dialog until its wording and pending state have been inspected. Dismiss one request and approve the next. Check the persisted ticket after each action.

Hold the catalog request so that all three tools can run during loading and again after an HTTP failure. Reuse the same registry when Retry succeeds.

Malformed arguments and unavailable identifiers must have different failure statuses. Neither path may ask for approval, change the shopping list or modify any choice.

Compare pairs and triples in different request orders. Verify all lowest ids and check storage before and after these read-only operations.

Check the structured evidence returned for a member price and the offers that remain after its final day. The browser clock controls both reads.

Compare the returned ids with every ranked row after expanding the leaderboard. Apply each filter, combine store with kind, page through the results and check a drive-first order.

`browser-tools.spec.ts` uses an in-page registry to inspect the tools Angular registers and exercise their actual handlers. Start with all three tools, no support or one rejected registration. Each scenario must retain the ordinary best price.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-060` | `L1-002` | Tools for browser assistants (WebMCP). [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

The assistant belongs to the browser of the shopper; sorso exchanges nothing with an assistant service.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The tools run inside the application and read the loaded catalog. Only an approved save writes to device storage.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

The registration function binds each tool to checked reads of the catalog, and one tool may write to `ShortlistStore`.

![C4 component view for browser assistant tools](diagrams/c4-component.png)

### Class structure

The tool results share one described offer shape, and `status` tells an assistant which other fields exist.

![Class diagram for browser assistant tools](diagrams/class-structure.png)

### Behaviour — search the ranked offers

The arguments are checked before the catalog is read, and the state of the catalog is part of the answer.

![Sequence diagram: search the ranked offers](diagrams/sequence-search.png)

### Behaviour — save with approval

Approval comes from a browser dialog that names the offer, and the offer is judged again after the answer.

![Sequence diagram: save with approval](diagrams/sequence-save.png)
