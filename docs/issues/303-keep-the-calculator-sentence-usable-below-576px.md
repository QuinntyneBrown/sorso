# 303 — Keep the calculator sentence usable below 576px

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Test the two bases, result and error layouts at 360 and 575. Keep each field at least 44px high and the page within the screen.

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

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.7.
- Depends on [013](013-add-one-dollar-buys.md), [296](296-show-all-unit-amounts-and-the-case-difference.md).

## Done

Checked 360 and 575 px with both bases, extremes up to $10,000,000.00 per litre, two or three simultaneous errors, controls at least 44px high, a visible result ahead of examples and no sideways scroll.
