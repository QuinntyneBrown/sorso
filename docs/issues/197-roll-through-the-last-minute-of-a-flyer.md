# 197 — Roll through the last minute of a flyer

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify a positive minute count, then move through midnight. Recalculate the winner, usual price and lists within a minute without reload.

## Requirements

- [L2-004](../specs/L2.md#l2-004-flyer-countdown) — Flyer countdown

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

- Part of [050](050-acceptance-tests-for-the-best-buy-and.md). Check L2-004.3, L2-004.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Delaying the Toronto date boundary failed the rollover assertion. With it restored, the countdown reads one minute, then an open tab drops the saving and old winner, keeps six current offers and ranks the two remaining Metro flyers.
