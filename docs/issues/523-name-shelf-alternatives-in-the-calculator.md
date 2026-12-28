# 523 — Name shelf alternatives in the calculator

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

When the calculator quotes the winning flyer, pair it with each cheaper or matching shelf observation, its caveat and listing.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection
- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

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

- Reuse the existing shelf notes. Keep the flyer comparison unchanged and remove the notices when it is absent. Check L2-001.5 and L2-035.5.

## Done

At 360px the calculator retains both chain prices, dates, caveats and links beside the $3.29 flyer, including after a cheaper input. Reset and absent-winner states show neither observation.
