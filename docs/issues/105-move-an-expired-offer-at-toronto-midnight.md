# 105 — Move an expired offer at Toronto midnight

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Advance the fixture clock through the boundary with the page open and verify the current and expired lists change within one minute.

## Requirements

- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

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

- Part of [017](017-say-so-when-the-leaderboard-has-no.md). Check L2-033.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Delaying the status refresh by one minute made the test fail. At the real boundary, nine flyers expire and the Walmart shelf price goes stale. The same document moves all ten within two seconds.
