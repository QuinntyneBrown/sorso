# 076 — Respect reduced motion when the bottles appear

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the counting state as the bottles enter view. With reduced motion the final count and fills appear immediately.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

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

- Part of [013](013-add-one-dollar-buys.md). Check L2-062.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [075](075-draw-the-last-bottle-to-its-fractional-level.md).

## Done

Before the change the visible number started at 7.3. The test now sees 4.0 before entry, a rising count and the finished 7.3 with all bottles visible on a reduced motion request. A single flyer and reduced motion at load both show the final count directly.
