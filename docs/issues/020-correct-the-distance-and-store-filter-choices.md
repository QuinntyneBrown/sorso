# 020 — Correct the distance and store filter choices

**Status:** Completed · **Type:** Epic · **Journey:** J05 · **Effort:** 0.1 days

## Goal

Distance offers Any, 2, 5 and 10 km, and every store is listed, disabled with 0 when it has nothing.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [078 — Limit distance choices to the agreed radii](078-limit-distance-choices-to-the-agreed-radii.md)
- [x] [079 — Include unpriced stores in the store choices](079-include-unpriced-stores-in-the-store-choices.md)

## Notes

- `DISTANCES` also holds 8 and 15. Decision D-02 (2, 5, 10) stands until the owner changes it.
- Stores with no current offer, such as Costco, are left out of the store filter (`leaderboard/leaderboard.ts`) instead of disabled (L2-016.4).
- Both checks apply to the existing filter controls and carry over to the restyle in [018](018-restyle-the-filters-chips-and-no-match.md).
