# 299 — Reset the calculator within the form

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Clear every field, result and error, then focus the price input. Test keyboard activation.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.6.
- Depends on [013](013-add-one-dollar-buys.md), [295](295-switch-between-individual-sizes-and-total-volume.md).

## Done

Pressed Enter to clear a sourced preset and Space to clear three invalid fields. Both returned focus to the empty price with no errors, attribution, result or drawing.
