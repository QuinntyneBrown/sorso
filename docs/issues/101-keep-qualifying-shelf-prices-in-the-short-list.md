# 101 — Keep qualifying shelf prices in the short list

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Start with two unranked offers and show every additional shelf price at or below the best buy. Expanding gives the full set with no duplicates.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking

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

- Part of [016](016-shorten-the-leaderboard-with-show-all.md). Check L2-006.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The full list had no disclosure, and seven rows appeared instead of four when Metro led. The two-item preview now keeps all additional qualifying shelf observations, opens to seven unique entries and moves focus to the first new store. The full drive-order test opens both lists.
