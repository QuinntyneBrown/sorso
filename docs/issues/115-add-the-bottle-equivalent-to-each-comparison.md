# 115 — Add the bottle equivalent to each comparison

**Status:** Open · **Type:** Slice · **Journey:** J11 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the shared count for each sized offer with an accessible text equivalent. Do not infer a count for an unknown size.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content
- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)
- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [031](031-give-each-kind-of-comparison-its-own.md). Check L2-025.1, L2-025.9 and L2-062.2. Use [384](384-measure-water-per-dollar-for-the-comparison.md).
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).
