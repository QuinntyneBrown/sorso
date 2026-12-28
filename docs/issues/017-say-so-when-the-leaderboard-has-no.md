# 017 — Say so when the leaderboard has no current offer

**Status:** Open · **Type:** Slice · **Journey:** J16 · **Effort:** 1 day

## Goal

When nothing is current the list says so and offers the lapsed prices, instead of "0 offers: 0 ranked, 0 unranked".

## Requirements

- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states
- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings
- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Mocks: `pages/leaderboard/empty.html`, `empty-lapsed-shown.html`. Add browser tests for the lapsed control, badges and "Starting soon" (L2-030.1-3, L2-033.5-6, L2-044.3).
- Depends on 014.
