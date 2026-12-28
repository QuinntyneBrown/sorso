# 265 — Restyle expanded row facts and actions

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the facts and actions pattern to each expanded row. Keep the score, controls, estimate and member terms.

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

- Part of [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Check L2-006.3.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [263](263-apply-the-ranked-row-grid.md).

## Done

The expanded pack, bottles per dollar, drive estimate, selected price, membership terms and actions stay attached to the offer. Checked score and store dialogs, keyboard focus return and narrow-screen layout. Delayed store navigation preserves focus if the shopper has already moved to Save.
