# 384 — Measure water per dollar for the comparison

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the same fractions across all comparison columns. Renderable quantities are hundredths of a litre and tenths of a bottle, with no estimate for an unsized offer.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content
- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)
- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Compute L2-025.9 for [115](115-add-the-bottle-equivalent-to-each-comparison.md) from the shared calculation in [072](072-calculate-bottles-per-dollar-exactly.md).

## Done

The new test failed without a comparison calculation. It now checks 3.65 L and 7.3 bottle equivalents for the leading flyer, 2.00 L and 4.0 for Metro, and 4.03 L and 8.1 for the shelf observation. An unsized listing has no result.
