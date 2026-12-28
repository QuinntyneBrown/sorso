# 349 — Check the shelf cutoff and a new observation

**Status:** Open · **Type:** Slice · **Journey:** J16 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Prove which day the Walmart price leaves current lists and the median. Check that a new observation restores it and a slow clock cannot move it back.

## Requirements

- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started
- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time

## Design

- [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-033.1, L2-033.2, L2-033.4, L2-032.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
