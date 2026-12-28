# 325 — Calculate the common water scale for the current board

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.025 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the exact 500 mL count per dollar. Scale to the best volume per dollar among current sized prices including shelf observations, independently of rank. Omit unknown sizes.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [099](099-add-the-bottle-equivalent-to-a-sized-row.md). Check L2-006.10, L2-062.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).

## Done

The missing waterLevels export failed the new test. Exact fractions now yield the separate count and fill for all 14 current sized offers, including the lower shelf observation and a pack range. Unknown sizes and expired offers have no level.
