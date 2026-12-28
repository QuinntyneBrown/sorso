# 078 — Limit distance choices to the agreed radii

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Offer Any, 2, 5 and 10 km only. The fixture’s two-kilometre choice returns four offers. Keep the same options in every filter control.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters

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

- Part of [020](020-correct-the-distance-and-store-filter-choices.md). Check L2-016.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The test first found 8 and 15 km. It now checks both widths, the four offers from Food Basics and FreshCo within 2 km and the retained selection in the phone sheet. The choices match the Prices design and filter mocks.
