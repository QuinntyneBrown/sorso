# 353 — Check both sides of each calculator limit

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Accept the exact minimum and maximum price, volume and count. Reject the adjacent values outside every limit and invalid decimals.

## Requirements

- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding
- [L2-011](../specs/L2.md#l2-011-calculator-validation-and-recovery) — Calculator validation and recovery

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-009.4, L2-011.1, L2-011.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The calculator accepts the price, volume and count boundaries and rejects adjacent out-of-range values, comma decimals, too many price decimals and fractional counts. The catalog rejects zero and negative pack prices and volumes. Disallowing the exact minimum and disabling catalog validation both failed their targeted checks.
