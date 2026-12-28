# 326 — Show the water and its bottle count on each priced row

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use one value for the water level and its text equivalent. Check both flyer and shelf rows, pack ranges, unknown sizes and reduced motion.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [099](099-add-the-bottle-equivalent-to-a-sized-row.md). Check L2-006.10, L2-062.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md), [325](325-calculate-the-common-water-scale-for-the-current.md).

## Done

The missing accessible water track failed the first check. The restored views show a common scale and a spoken and written bottle count, with no track for an unsized pack. The Prices design, static examples, phone and wide views and reduced motion were checked.
