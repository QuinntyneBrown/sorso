# 062 — Add an Ontario Costco price

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.5 days

## Goal

Costco shows a checked water price instead of "no price found".

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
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

- **Needs the owner:** probably a Costco membership or a shelf visit. If no Ontario price can be sourced, leave the store unpriced.
- Depends on 002.
