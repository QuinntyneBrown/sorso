# 218 — Recover a ticket after a quota failure

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep a line when writing fails, restore storage and verify the next edit is persisted after reload.

## Requirements

- [L2-040](../specs/L2.md#l2-040-storage-unavailable-or-full) — Storage unavailable or full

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-040.2, L2-040.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

A single quota failure kept the first offer on screen and announced the storage warning. The very next edit saved both entries in order across reload. Preventing that retry broke the test. Ending the warning after recovery is covered in #323.
