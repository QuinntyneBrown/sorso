# 050 — Acceptance tests for the best buy and leaderboard

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days

## Goal

Selection, content, saving, countdown, ranking rows and filter counts are each proven in the browser.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection
- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-003](../specs/L2.md#l2-003-saving-against-the-usual-price) — Saving against the usual price
- [L2-004](../specs/L2.md#l2-004-flyer-countdown) — Flyer countdown
- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-016](../specs/L2.md#l2-016-filters) — Filters

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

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

- Only criteria not already traced by earlier issues.
- Depends on 045.
