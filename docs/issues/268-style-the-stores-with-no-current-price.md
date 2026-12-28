# 268 — Style the stores with no current price

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the Costco audit note along with the dated Food Basics and Walmart reasons on December 31. Link each store.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Check L2-005.2, L2-005.3.
- Depends on [008](008-move-the-app-shell-to-the-design.md).

## Done

December 31 shows Food Basics with the December 30 expiry, Walmart with the December 23 check and Costco with its December 24 store audit. All three source links match the fixture. Dossiers return keyboard focus to their own store, and the historical price stays folded away.
