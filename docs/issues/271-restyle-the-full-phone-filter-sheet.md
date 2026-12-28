# 271 — Restyle the full phone filter sheet

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Show all six choices and live count in the bottom sheet. Verify the close action states the updated count.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability
- [L2-016](../specs/L2.md#l2-016-filters) — Filters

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

- Part of [018](018-restyle-the-filters-chips-and-no-match.md). Check L2-018.1, L2-018.6, L2-016.4.
- Depends on [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md).

## Done

At 360×640 the bottom sheet presents brand and pack checkboxes plus the four selectors. Choosing Eska changes 16 matches to one. Adding Cans leaves zero. Removing Cans restores the one result. The visible count and closing action agree. Keyboard focus returns to All filters.
