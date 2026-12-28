# 022 — Offer pairs of filters to remove when nothing matches

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 1 day

## Goal

When removing one filter brings nothing back, the no-match state offers pairs.

## Requirements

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

- L2-044.4. Mock: `pages/leaderboard/no-results-two.html`.
- Depends on 018.
