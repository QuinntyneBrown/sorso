# 011 — Restyle the best buy

**Status:** Completed · **Type:** Epic · **Journey:** J01 · **Effort:** 0.7 days

## Goal

The best buy shows as the price at the waterline, with its facts and countdown, in the current and no-deal views.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-004](../specs/L2.md#l2-004-flyer-countdown) — Flyer countdown
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [255 — Set the winner price at the waterline](255-set-the-winner-price-at-the-waterline.md)
- [x] [256 — Place the winning store and condition at the price](256-place-the-winning-store-and-condition-at-the.md)
- [x] [257 — Place the countdown on the waterline](257-place-the-countdown-on-the-waterline.md)
- [x] [258 — Group the winner actions at the surface](258-group-the-winner-actions-at-the-surface.md)
- [x] [259 — Group shelf evidence and facts below the surface](259-group-shelf-evidence-and-facts-below-the-surface.md)
- [x] [260 — Restyle the no-deal panel](260-restyle-the-no-deal-panel.md)
- [x] [261 — Verify the winner fits before scrolling](261-verify-the-winner-fits-before-scrolling.md)

- [x] [511 — Ship the tilted bottle once](511-ship-the-tilted-bottle-once.md)
- [x] [512 — Fit the price to the waterline](512-fit-the-price-to-the-waterline.md)
- [x] [513 — Let the water settle after one rise](513-let-the-water-settle-after-one-rise.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/home/`. Keep heading, price and store visible without scrolling at 360x640 and 1280x720 (L2-002.3).
- Include the "Compare prices" link in the mocks.
- Depends on 008.
