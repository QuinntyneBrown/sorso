# 196 — Check days left and the final night

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use Toronto time at noon on the fixture day and final day. Check both countdown formats and the end date.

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

- Part of [050](050-acceptance-tests-for-the-best-buy-and.md). Check L2-004.1, L2-004.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Replacing the final-day wording made the test fail. With it restored, the same tab shows the dated countdown at noon on Dec 27 and the time left tonight at noon on Dec 30.
