# 217 — Block device storage on first load

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Make reads and writes throw. Verify the app still works in memory and one dismissible warning covers subsequent edits.

## Requirements

- [L2-040](../specs/L2.md#l2-040-storage-unavailable-or-full) — Storage unavailable or full
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-040.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Blocked localStorage before the theme script ran. Changed the theme and unit, compared, saved, dismissed the single warning and reached the in-memory ticket. Only one storage diagnostic occurred. Altering the warning wording broke the test.
