# 003 — Show each store's true lowest price on the radar list

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 1 day

## Goal

The radar list states each store's lowest current price, and labels it when it is a shelf price.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated (already stated by L2-019.4 and L2-035; no change to their wording)
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: corrects wording or data already designed; no new layout
- [x] 4. HTML mocks match the design (UI) — N/A: corrects wording or data already designed; no new layout
- [x] 5. Design system updated (UI) — N/A: corrects wording or data already designed; no new layout
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- `radar/radar.ts:71-72` takes `ranked[0] ?? unranked[0]`, so any flyer price beats a cheaper shelf price: Real Canadian Superstore and No Frills show sparkling water although a cheaper shelf price is listed (L2-019.4).
- Depends on 002.

## Done

- `lowestOffer` in `domain/leaderboard.ts` picks each store's lowest current price, flyer or shelf, preferring the flyer price on a tie. No Frills now shows $0.25 per L and Real Canadian Superstore $0.27, both marked as shelf prices, on the fixture catalog.
- A marker's accessible name now says "shelf price" too.
- The panel, map key and marker names now say "lowest still water on a flyer": the list below shows a lower shelf price at No Frills, so the old wording would have been wrong.
