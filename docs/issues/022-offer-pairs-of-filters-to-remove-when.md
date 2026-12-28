# 022 — Offer pairs of filters to remove when nothing matches

**Status:** Completed · **Type:** Epic · **Journey:** J19 · **Effort:** 0.15 days

## Goal

When removing one filter brings nothing back, the no-match state offers pairs.

## Requirements

- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [080 — Find pairs of filters that restore results](080-find-pairs-of-filters-that-restore-results.md)
- [x] [081 — Apply both filter removals in one action](081-apply-both-filter-removals-in-one-action.md)

## Notes

- L2-044.4. Mock: `pages/leaderboard/no-results-two.html`.
- Use the same no-match view before and after [018](018-restyle-the-filters-chips-and-no-match.md).
