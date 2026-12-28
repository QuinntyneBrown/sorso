# 257 — Place the countdown on the waterline

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the countdown layout for regular days, last day and final hour. Keep the visible end date and accessible equivalent.

## Requirements

- [L2-004](../specs/L2.md#l2-004-flyer-countdown) — Flyer countdown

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

- Part of [011](011-restyle-the-best-buy.md). Check L2-004.1, L2-004.2, L2-004.3.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [255](255-set-the-winner-price-at-the-waterline.md).

## Done

The waterline states the end date and countdown in full words. Verified the normal day, final day, last minute, machine-readable date and automatic rollover with the Toronto clock.
