# 278 — Preserve the filter sentence across resize

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At the breakpoint the controls switch without losing any selected values or access to the full filters. Check 360px and 768px with keyboard.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Part of [019](019-add-the-filter-sentence.md). Check L2-018.4, L2-018.5.
- Depends on [018](018-restyle-the-filters-chips-and-no-match.md), [277](277-complete-the-sentence-with-sort-and-all-filters.md).

## Done

The 360px and 768px round trip preserves the chosen packs and closest sort. Keyboard focus follows the visible button when a field disappears and stays on the checkbox when the dialog resizes without overflowing.
