# 019 — Add the filter sentence

**Status:** Completed · **Type:** Epic · **Journey:** J05 · **Effort:** 0.275 days

## Goal

From 768px a shopper filters and sorts by changing words in one sentence; "All filters" opens the rest.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [275 — Put kind and brand into the filter sentence](275-put-kind-and-brand-into-the-filter-sentence.md)
- [x] [276 — Add pack and radius to the sentence](276-add-pack-and-radius-to-the-sentence.md)
- [x] [277 — Complete the sentence with sort and all filters](277-complete-the-sentence-with-sort-and-all-filters.md)
- [x] [278 — Preserve the filter sentence across resize](278-preserve-the-filter-sentence-across-resize.md)

## Notes

- New `FilterSentence` bound to the same `filters` and `sort` as `FilterRibbon` (L2-018.2, L2-018.4-5).
- Depends on 018.
