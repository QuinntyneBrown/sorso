# 013 — Add "One dollar buys"

**Status:** Completed · **Type:** Epic · **Journey:** J02 · **Effort:** 0.525 days

## Goal

A shopper sees how many 500 mL bottles one dollar buys at the two cheapest still flyer prices.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [072 — Calculate bottles per dollar exactly](072-calculate-bottles-per-dollar-exactly.md)
- [x] [073 — Select the two still flyers for one dollar](073-select-the-two-still-flyers-for-one-dollar.md)
- [x] [074 — Show both bottle counts with their sources](074-show-both-bottle-counts-with-their-sources.md)
- [x] [075 — Draw the last bottle to its fractional level](075-draw-the-last-bottle-to-its-fractional-level.md)
- [x] [076 — Respect reduced motion when the bottles appear](076-respect-reduced-motion-when-the-bottles-appear.md)
- [x] [077 — Check bottle captions at every breakpoint](077-check-bottle-captions-at-every-breakpoint.md)

## Notes

- Mocks: `pages/one-dollar/`. New `OneDollarBuys` component and `bottlesPerDollar` on exact fractions.
- The section sits after the hero in `Home`. It uses the existing `stillWater` selection and does not require the hero restyle in [011](011-restyle-the-best-buy.md).
