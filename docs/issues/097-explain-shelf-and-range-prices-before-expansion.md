# 097 — Explain shelf and range prices before expansion

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Give a shelf price its warning and caveat, and state both ends of a pack range beside the price calculated with the smaller size.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking

## Design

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

- Part of [015](015-give-every-offer-row-all-its-facts.md). Check L2-006.4, L2-006.8.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [013](013-add-one-dollar-buys.md).

## Done

The Toronto caveat was missing before expansion. It and the reason for pricing a variable pack by 2.64 L now stay visible beside the row. Both shelf and range examples are reflected in Prices and the static mocks. Checked the unranked marker, absent score and $2.84 per litre.
