# 015 — Give every offer row all its facts in the chosen unit

**Status:** Completed · **Type:** Epic · **Journey:** J04 · **Effort:** 0.4 days

## Goal

On a phone and in the dossier, a row shows the advertised price, the drive estimate and prices in the chosen unit.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [094 — Keep the advertised pack price visible on phones](094-keep-the-advertised-pack-price-visible-on-phones.md)
- [x] [095 — Give expanded rows their drive estimate](095-give-expanded-rows-their-drive-estimate.md)
- [x] [096 — Use the selected unit in every row label](096-use-the-selected-unit-in-every-row-label.md)
- [x] [097 — Explain shelf and range prices before expansion](097-explain-shelf-and-range-prices-before-expansion.md)
- [x] [098 — Check the unsized row as sold](098-check-the-unsized-row-as-sold.md)
- [x] [099 — Add the bottle equivalent to a sized row](099-add-the-bottle-equivalent-to-a-sized-row.md)

## Notes

- `.ledger__side` is hidden below 768px, so the advertised price appears only after "More" (L2-006.2, L2-006.9).
- `offer-row/offer-view.ts:99` always writes "per L" whatever the unit (L2-008.2).
- Expanded rows lack the drive minutes (L2-006.3).
- Add the per-row "One dollar buys" water level from the leaderboard mock, with a text equivalent.
- Check that shelf caveats and pack ranges may stay behind "More" (L2-006.4, L2-006.8).
- Carry these row facts into [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Use the calculation from [072](072-calculate-bottles-per-dollar-exactly.md).
