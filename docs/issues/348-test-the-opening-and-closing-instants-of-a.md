# 348 — Test the opening and closing instants of a flyer

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the second on either side of Toronto midnight and the short daylight saving day on March 14.

## Requirements

- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time

## Design

- [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md)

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-032.1, L2-032.2, L2-032.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Treating the whole opening day as upcoming failed the new check. The inclusive boundaries and the 23-hour Toronto day now pass at the exact UTC seconds.
