# 119 — Exclude lapsed and future columns from the verdict

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Exercise expired, stale and upcoming statuses. Keep the correct label on each and exclude it from the winner.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Part of [031](031-give-each-kind-of-comparison-its-own.md). Check L2-025.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).

## Done

Fixed the generic refusal and made the start label explicit. Exercised an expired and an upcoming flyer beside a current one, and two stale shelf prices. All three keep the status in the product and validity rows with no recommendation.
