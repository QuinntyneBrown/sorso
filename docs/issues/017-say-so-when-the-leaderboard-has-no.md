# 017 — Say so when the leaderboard has no current offer

**Status:** Completed · **Type:** Epic · **Journey:** J16 · **Effort:** 0.275 days

## Goal

When nothing is current the list says so and offers the lapsed prices, instead of "0 offers: 0 ranked, 0 unranked".

## Requirements

- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states
- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings
- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [103 — Name the last check when no offers are current](103-name-the-last-check-when-no-offers-are.md)
- [x] [104 — Show dated badges on lapsed offers](104-show-dated-badges-on-lapsed-offers.md)
- [x] [105 — Move an expired offer at Toronto midnight](105-move-an-expired-offer-at-toronto-midnight.md)
- [x] [106 — Separate upcoming prices from current offers](106-separate-upcoming-prices-from-current-offers.md)

## Notes

- Mocks: `pages/leaderboard/empty.html`, `empty-lapsed-shown.html`. Add browser tests for the lapsed control, badges and "Starting soon" (L2-030.1-3, L2-033.5-6, L2-044.3).
- Use the existing lists and retain these states through [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md).
