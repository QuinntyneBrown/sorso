# 295 — Switch between individual sizes and total volume

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Place the count and size in the sentence. Switching to a total removes the count, preserves the labelled size and keeps both calculations exact.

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

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.1, L2-010.2.
- Depends on [013](013-add-one-dollar-buys.md), [294](294-start-the-calculator-sentence-with-the-price.md).

## Done

Switched basis by Enter and Space. Verified exact amounts and written calculations for $5.39 for 40 × 500 mL, $1.25 per 1000 mL, and the return to 40 containers.
