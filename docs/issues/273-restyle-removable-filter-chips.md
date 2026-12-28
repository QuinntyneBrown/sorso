# 273 — Restyle removable filter chips

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Give each choice its own named removal and keep Clear filters. Retain keyboard focus when the last chip disappears.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability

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

- Part of [018](018-restyle-the-filters-chips-and-no-match.md). Check L2-018.3, L2-018.4.
- Depends on [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md).

## Done

At 360px the new named group keeps focus through removals at both ends and after Clear filters. The last removal returns to Close in the dialog or the results heading on the board.
