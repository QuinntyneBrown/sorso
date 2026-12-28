# 050 — Acceptance tests for the best buy and leaderboard

**Status:** Completed · **Type:** Epic · **Journey:** J01 · **Effort:** 0.45 days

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

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [192 — Check every part of the lapsed best buy](192-check-every-part-of-the-lapsed-best-buy.md)
- [x] [193 — Check the complete winning flyer in all units](193-check-the-complete-winning-flyer-in-all-units.md)
- [x] [194 — Check every winner action and direction target](194-check-every-winner-action-and-direction-target.md)
- [x] [195 — Exercise the saving boundaries in the browser](195-exercise-the-saving-boundaries-in-the-browser.md)
- [x] [196 — Check days left and the final night](196-check-days-left-and-the-final-night.md)
- [x] [197 — Roll through the last minute of a flyer](197-roll-through-the-last-minute-of-a-flyer.md)
- [x] [198 — Check the skipped rank and all expanded controls](198-check-the-skipped-rank-and-all-expanded-controls.md)
- [x] [199 — Verify multiple brands and a pack together](199-verify-multiple-brands-and-a-pack-together.md)
- [x] [200 — Check choices with no results and unnamed brands](200-check-choices-with-no-results-and-unnamed-brands.md)

## Notes

- Only criteria not already traced by earlier issues.
- Add checks beside the behaviour as it lands and rerun after [045](045-remove-the-old-stylesheets.md). Keep the full winner-action check after [012](012-complete-the-best-buy-shelf-price-actions.md) and the complete ranked-list check after [016](016-shorten-the-leaderboard-with-show-all.md).
