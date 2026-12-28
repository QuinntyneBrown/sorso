# 031 — Give each kind of comparison its own verdict and show advertised prices

**Status:** Completed · **Type:** Epic · **Journey:** J11 · **Effort:** 0.475 days

## Goal

The page names a winner only when the offers are alike and confirmed, and every column shows the advertised price.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [114 — Include the advertised pack price in each column](114-include-the-advertised-pack-price-in-each-column.md)
- [x] [115 — Add the bottle equivalent to each comparison](115-add-the-bottle-equivalent-to-each-comparison.md)
- [x] [116 — Name mixed drinks without choosing a winner](116-name-mixed-drinks-without-choosing-a-winner.md)
- [x] [117 — Recommend a call for a cheaper shelf price](117-recommend-a-call-for-a-cheaper-shelf-price.md)
- [x] [118 — Explain a missing size on Compare](118-explain-a-missing-size-on-compare.md)
- [x] [119 — Exclude lapsed and future columns from the verdict](119-exclude-lapsed-and-future-columns-from-the-verdict.md)
- [x] [120 — Check case differences and joint low prices](120-check-case-differences-and-joint-low-prices.md)

## Notes

- Separate verdicts for two kinds of water, a lower shelf price and an unknown size (L2-025.4-6).
- Each column keeps the advertised price with the pack (L2-025.1).
- Add the "One dollar buys" water level per column from the mocks.
- Use the shared calculation in [072](072-calculate-bottles-per-dollar-exactly.md). Keep these verdicts through [029](029-restyle-the-comparison-page.md).
