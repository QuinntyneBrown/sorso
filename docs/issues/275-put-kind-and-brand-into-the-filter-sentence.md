# 275 — Put kind and brand into the filter sentence

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At 768px and wider show the inline kind and brand controls. Keep the full dialog selections and announce the result.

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

- Part of [019](019-add-the-filter-sentence.md). Check L2-018.2.
- Depends on [018](018-restyle-the-filters-chips-and-no-match.md).

## Done

At 768px, keyboard changes flow from water to brand, a second brand selected in the dialog is summarized, and clearing brand keeps still water and seven matches. Zero-count and forced-colour checks pass.
