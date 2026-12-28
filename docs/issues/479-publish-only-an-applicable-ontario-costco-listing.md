# 479 — Publish only an applicable Ontario Costco listing

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

When verified public or owner-supplied evidence is available, update the source and coverage note. Validate status, conditions and the unchanged fixed fixture.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [062](062-add-an-ontario-costco-price.md). Check L2-005.2, L2-035.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [477](477-check-for-ontario-warehouse-price-evidence.md).
