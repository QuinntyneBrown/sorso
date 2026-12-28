# 100 — Start with five ranked rows

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Offer “Show all 9 ranked offers” on the fixture and reveal all nine in rank order including the tie at six. Leave a filtered list intact.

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

- Part of [016](016-shorten-the-leaderboard-with-show-all.md). Check L2-006.6, L2-006.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The five-row control was missing. It now opens the full nine in price or distance order and moves keyboard focus to row six. The tied prices are both rank six and the next is eight. Filtered and score groups stay complete. The existing full-order checks now open the list first.
