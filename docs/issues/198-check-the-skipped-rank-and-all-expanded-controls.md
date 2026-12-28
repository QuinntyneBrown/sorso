# 198 — Check the skipped rank and all expanded controls

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Expand the full fixture. Verify both sixes and the next eight. Confirm save, compare, deal, store, score, caveat and travel actions for the applicable row.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [050](050-acceptance-tests-for-the-best-buy-and.md). Check L2-006.1, L2-006.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Renaming the deal action failed the test. At 360px the two cans have rank six followed by eight. The No Frills row opens its own score and store, keeps the date caveat and travel estimate, saves and compares only that offer, and leads to the matching card.
