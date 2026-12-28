# 028 — Turn the Truth Calculator into a sentence in the new look

**Status:** Completed · **Type:** Epic · **Journey:** J06 · **Effort:** 0.65 days

## Goal

A shopper types a price into a sentence and reads the answer, with what one dollar buys.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator
- [L2-011](../specs/L2.md#l2-011-calculator-validation-and-recovery) — Calculator validation and recovery

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [294 — Start the calculator sentence with the price](294-start-the-calculator-sentence-with-the-price.md)
- [x] [295 — Switch between individual sizes and total volume](295-switch-between-individual-sizes-and-total-volume.md)
- [x] [296 — Show all unit amounts and the case difference](296-show-all-unit-amounts-and-the-case-difference.md)
- [x] [297 — Show the water level for a typed deal](297-show-the-water-level-for-a-typed-deal.md)
- [x] [298 — Attach evidence to calculator presets](298-attach-evidence-to-calculator-presets.md)
- [x] [299 — Reset the calculator within the form](299-reset-the-calculator-within-the-form.md)
- [x] [300 — Connect calculator errors to the affected fields](300-connect-calculator-errors-to-the-affected-fields.md)
- [x] [301 — Check calculator limits and literal markup](301-check-calculator-limits-and-literal-markup.md)
- [x] [302 — Check price updates without submitting](302-check-price-updates-without-submitting.md)
- [x] [303 — Keep the calculator sentence usable below 576px](303-keep-the-calculator-sentence-usable-below-576px.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- L2-010 and `pages/calculator/`: a price, then a count and size or one total volume. Keep `parseCalculatorField` (decision D-03).
- Include the water level in the result. Test reset, presets and 360px (L2-010.4-7).
- Depends on 013.
