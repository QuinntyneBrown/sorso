# 106 — Separate upcoming prices from current offers

**Status:** Open · **Type:** Slice · **Journey:** J16 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Show a future flyer only under “Starting soon” with its first day. Check the winner, ranks, scores and median exclude it.

## Requirements

- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

## Design

- [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md)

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

- Part of [017](017-say-so-when-the-leaderboard-has-no.md). Check L2-033.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
