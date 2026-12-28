# 277 — Complete the sentence with sort and all filters

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Expose all three sort orders and the full-dialog action. Check keyboard traversal, focus return and state updates both ways.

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

- Part of [019](019-add-the-filter-sentence.md). Check L2-018.2, L2-018.4.
- Depends on [018](018-restyle-the-filters-chips-and-no-match.md), [276](276-add-pack-and-radius-to-the-sentence.md).

## Done

All five inline controls work in keyboard order. The three sorts announce their changes, the full dialog updates the sentence and a store selection survives a sort. Closed and excluded stores stay out of the choices.
