# 297 — Show the water level for a typed deal

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the same exact bottles-per-dollar calculation. Show a level and its text equivalent only when the input is valid.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator
- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)
- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.3, L2-062.2.
- Depends on [013](013-add-one-dollar-buys.md), [296](296-show-all-unit-amounts-and-the-case-difference.md).

## Done

Checked 3.71 L and 800 mL per dollar against a fixed 3.65 L benchmark. Exercised missing, invalid and extreme values, and compared the fill at reduced motion.
