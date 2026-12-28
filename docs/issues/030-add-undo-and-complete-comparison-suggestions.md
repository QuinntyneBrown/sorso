# 030 — Add Undo and complete comparison suggestions

**Status:** Completed · **Type:** Epic · **Journey:** J11 · **Effort:** 0.425 days

## Goal

A removed or cleared comparison can be undone, and up to 5 offers are suggested, including a lower shelf price.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [107 — Refuse a fourth comparison in plain language](107-refuse-a-fourth-comparison-in-plain-language.md)
- [x] [108 — Undo removal of one comparison column](108-undo-removal-of-one-comparison-column.md)
- [x] [109 — Undo clearing the comparison](109-undo-clearing-the-comparison.md)
- [x] [110 — Invalidate comparison undo after another change](110-invalidate-comparison-undo-after-another-change.md)
- [x] [111 — Suggest unselected deals including a qualifying shelf price](111-suggest-unselected-deals-including-a-qualifying-shelf-price.md)
- [x] [112 — Explain a shelf suggestion on Compare](112-explain-a-shelf-suggestion-on-compare.md)
- [x] [113 — Drop retired comparisons with notice](113-drop-retired-comparisons-with-notice.md)

## Notes

- L2-024.4 and L2-024.6; refusal text exactly as L2-024.2. Mocks: `removed.html`, `cleared.html`.
- Use existing selection controls. Preserve these states in [029](029-restyle-the-comparison-page.md).
