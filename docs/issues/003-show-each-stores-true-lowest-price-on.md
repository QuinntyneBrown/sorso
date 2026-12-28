# 003 — Show each store's true lowest price on the radar list

**Status:** Open · **Type:** Slice · **Journey:** J08 · **Effort:** 1 day

## Goal

The radar list states each store's lowest current price, and labels it when it is a shelf price.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 4. HTML mocks match the design (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 5. Design system updated (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- `radar/radar.ts:71-72` takes `ranked[0] ?? unranked[0]`, so any flyer price beats a cheaper shelf price: Real Canadian Superstore and No Frills show sparkling water although a cheaper shelf price is listed (L2-019.4).
- Depends on 002.
