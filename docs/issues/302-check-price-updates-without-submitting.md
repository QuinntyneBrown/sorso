# 302 — Check price updates without submitting

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Change price, count and size. Verify a recalculation within 100 ms with no submission or network request.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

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

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.5.
- Depends on [013](013-add-one-dollar-buys.md), [296](296-show-all-unit-amounts-and-the-case-difference.md).

## Done

Detected a delayed calculation in a temporary build. Verified the actual price, count and volume changes within 100 ms, without a request or submission.
