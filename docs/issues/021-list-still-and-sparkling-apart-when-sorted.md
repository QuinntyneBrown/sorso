# 021 — List still and sparkling apart when sorted by score

**Status:** Completed · **Type:** Epic · **Journey:** J05 · **Effort:** 0.225 days

## Goal

"Best score first" shows two labelled lists, each ranked from 1.

## Requirements

- [L2-017](../specs/L2.md#l2-017-sorting) — Sorting

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [082 — Keep cheapest order independent of units](082-keep-cheapest-order-independent-of-units.md)
- [x] [083 — Keep unranked offers last when sorting by drive](083-keep-unranked-offers-last-when-sorting-by-drive.md)
- [x] [084 — Rank still and sparkling scores separately](084-rank-still-and-sparkling-scores-separately.md)

## Notes

- L2-017.3. Mock: `pages/leaderboard/sort-score.html`. Test the three sorts (L2-017).
- The existing ranked list supports the sort independently of the restyle in [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md).
