# 272 — Center the full filters above the breakpoint

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At 768px and above present the same controls in a centered dialog. Closing preserves applied selections and restores focus.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Part of [018](018-restyle-the-filters-chips-and-no-match.md). Check L2-018.2, L2-018.6.
- Depends on [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md), [271](271-restyle-the-full-phone-filter-sheet.md).
