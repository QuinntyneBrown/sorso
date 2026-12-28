# 077 — Check bottle captions at every breakpoint

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify caption, numerals and bottles stay apart from 360px through 1440px in light and dark. Cover one and two offers.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [013](013-add-one-dollar-buys.md). Check L2-062.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [075](075-draw-the-last-bottle-to-its-fractional-level.md).

## Done

The layout checks cover 15 widths from 360 to 1440, light and dark, one and two flyers, and both sides of the short-screen breakpoint. Moving the number outside the page made the check fail. The restored layout passes.
