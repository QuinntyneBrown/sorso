# 096 — Use the selected unit in every row label

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Switch between the three units and verify both visible and accessible prices on the board and in the dossier.

## Requirements

- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher
- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)
- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Part of [015](015-give-every-offer-row-all-its-facts.md). Check L2-008.2, L2-006.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).

## Done

An expanded row still said $0.27 per L after a bottle was selected. The board, expanded facts and dossier now use one amount and unit. The visible and spoken label and all three choices pass. The unit label uses the existing row pattern.
