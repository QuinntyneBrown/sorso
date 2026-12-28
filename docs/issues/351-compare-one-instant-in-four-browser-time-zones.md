# 351 — Compare one instant in four browser time zones

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Read the winning offer, usual price, countdown, scores and statuses in Toronto, Vancouver, UTC and Tokyo with the same frozen instant.

## Requirements

- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time
- [L2-014](../specs/L2.md#l2-014-il-sorso-score) — Il Sorso score

## Design

- [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md)
- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-032.4, L2-014.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Using UTC for the market date caused the last-minute check to fail. With Toronto restored, the four browser zones agree on the last minute, 16 current prices, the winner, the usual price and both still scores.
