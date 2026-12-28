# 350 — Keep an older flyer through its last day

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At day eight verify that an open Metro window is current and shows the original check date.

## Requirements

- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

## Design

- [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: date wording in the existing check line
- [x] 4. HTML mocks match the design (UI) — N/A: date wording in the existing check line
- [x] 5. Design system updated (UI) — N/A: date wording in the existing check line
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-033.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The test initially found only the age of the check. The collapsed Metro row now gives the Dec 27, 2026 check date, the elapsed days and rank one on both Jan 4 and the final day, Jan 6.
