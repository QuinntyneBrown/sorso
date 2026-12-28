# 200 — Check choices with no results and unnamed brands

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Exercise an empty brand or pack and an unspecified label. Disable zero choices and exclude unknown labels from both store and national filters.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters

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

- Part of [050](050-acceptance-tests-for-the-best-buy-and.md). Check L2-016.4, L2-016.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Admitting unspecified labels made the store filter fail. On Dec 31 two empty choices are disabled, two Metro prices are store brands, one Aquafina is national, and the three unspecified labels appear only without a brand restriction. An explicit label admits an unnamed observation.
