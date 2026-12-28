# 114 — Include the advertised pack price in each column

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep the advertised price beside its original pack independently of the chosen unit. Verify the dated source and travel estimate.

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

- Part of [031](031-give-each-kind-of-comparison-its-own.md). Check L2-025.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).

## Done

The old comparison gave only the pack size. All three fixture columns now include the advertised total. Switching units preserves the total, travel estimate and dated link. The comparison design, mock, system and contrast checks pass.
