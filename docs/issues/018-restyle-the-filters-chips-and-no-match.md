# 018 — Restyle the filters, chips and no-match state

**Status:** Completed · **Type:** Epic · **Journey:** J05 · **Effort:** 0.4 days

## Goal

The full filter set, active filters and the no-match state take the new look as a sheet on phones and a dialog from 768px.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters
- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability
- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [270 — Style the phone filter and sort controls](270-style-the-phone-filter-and-sort-controls.md)
- [x] [271 — Restyle the full phone filter sheet](271-restyle-the-full-phone-filter-sheet.md)
- [x] [272 — Center the full filters above the breakpoint](272-center-the-full-filters-above-the-breakpoint.md)
- [x] [273 — Restyle removable filter chips](273-restyle-removable-filter-chips.md)
- [x] [274 — Restyle the no-match choices](274-restyle-the-no-match-choices.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `dialogs/filters/`, `pages/leaderboard/filtered.html`, `no-results.html` (L2-018.1, L2-018.3, L2-018.6).
- Depends on 014.
