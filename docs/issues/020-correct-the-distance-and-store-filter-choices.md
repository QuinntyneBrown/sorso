# 020 — Correct the distance and store filter choices

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 1 day

## Goal

Distance offers Any, 2, 5 and 10 km, and every store is listed, disabled with 0 when it has nothing.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 4. HTML mocks match the design (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 5. Design system updated (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- `DISTANCES` also holds 8 and 15. Decision D-02 (2, 5, 10) stands until the owner changes it.
- Stores with no current offer, such as Costco, are left out of the store filter (`leaderboard/leaderboard.ts`) instead of disabled (L2-016.4).
- Depends on 018.
