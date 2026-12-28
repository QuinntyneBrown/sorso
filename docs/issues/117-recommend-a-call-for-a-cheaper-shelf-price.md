# 117 — Recommend a call for a cheaper shelf price

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

When the lowest offer is a chain shelf price, ask the shopper to confirm it with the store. Never name it the winner.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Part of [031](031-give-each-kind-of-comparison-its-own.md). Check L2-025.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).

## Done

The view previously gave a generic refusal for the $2.98 shelf price and recommended a flyer when a third column was added. Checked the conditional $0.31 saving, the equal-price message, and recovery after removing the shelf price.
