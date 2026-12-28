# 216 — Check tabular numerals on shopping facts

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Read computed styles for prices, volumes, distances, scores and time. Fix any missing tabular numerals.

## Requirements

- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-008.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Removing tabular numerals from the page failed the check. Computed styles now pass for the price, countdown, travel, pack, score and radar figures at 360px and 1280px, including one-dollar counts.
