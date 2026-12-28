# 082 — Keep cheapest order independent of units

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify equal-price tie-breaks by distance, score and id. Changing the displayed unit preserves the same ranked order.

## Requirements

- [L2-017](../specs/L2.md#l2-017-sorting) — Sorting

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [021](021-list-still-and-sparkling-apart-when-sorted.md). Check L2-017.1, L2-017.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Reversing the score tie-break failed the unit check. Starting with drive order failed the browser check. With both restored, the nine expected prices and offer IDs retain their order in all three units.
