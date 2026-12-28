# 061 — Add Giant Tiger and Shoppers Drug Mart stores

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 1 day

## Goal

Both chains appear as stores with measured distances and checked prices.

## Requirements

- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: catalog data only
- [ ] 4. HTML mocks match the design (UI) — N/A: catalog data only
- [ ] 5. Design system updated (UI) — N/A: catalog data only
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- **Needs an owner decision:** which branch of each chain to measure. Every address, distance, hour and price needs a source; never guess.
- This changes the fixed "8 stores" and the notes of L2-007; update L2 first. Tests keep the fixture catalog.
- Depends on 002.
