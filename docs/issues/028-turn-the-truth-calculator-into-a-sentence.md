# 028 — Turn the Truth Calculator into a sentence in the new look

**Status:** Open · **Type:** Slice · **Journey:** J06 · **Effort:** 3 days

## Goal

A shopper types a price into a sentence and reads the answer, with what one dollar buys.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator
- [L2-011](../specs/L2.md#l2-011-calculator-validation-and-recovery) — Calculator validation and recovery

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- L2-010 and `pages/calculator/`: a price, then a count and size or one total volume. Keep `parseCalculatorField` (decision D-03).
- Include the water level in the result. Test reset, presets and 360px (L2-010.4-7).
- Depends on 013.
