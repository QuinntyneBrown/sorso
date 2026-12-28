# 327 — Rescale the water when filtering out the leader

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.025 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep a single scale across the filtered ranked and unranked lists. Verify sorting, clearing and a better shelf price without changing the stated count.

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

- Part of [099](099-add-the-bottle-equivalent-to-a-sized-row.md). Check L2-006.11.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md), [326](326-show-the-water-and-its-bottle-count-on.md).

## Done

The Metro filter left the water at 47%. It now sets an 85% reference. At No Frills the shelf price sets the 97% cap, and clearing or changing sort restores the common scale. Counts stay fixed.
