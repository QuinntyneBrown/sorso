# 019 — Add the filter sentence

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 3 days

## Goal

From 768px a shopper filters and sorts by changing words in one sentence; "All filters" opens the rest.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability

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

- New `FilterSentence` bound to the same `filters` and `sort` as `FilterRibbon` (L2-018.2, L2-018.4-5).
- Depends on 018.
