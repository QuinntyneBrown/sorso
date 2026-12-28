# 018 — Restyle the filters, chips and no-match state

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 2 days

## Goal

The full filter set, active filters and the no-match state take the new look as a sheet on phones and a dialog from 768px.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters
- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability
- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `dialogs/filters/`, `pages/leaderboard/filtered.html`, `no-results.html` (L2-018.1, L2-018.3, L2-018.6).
- Depends on 014.
