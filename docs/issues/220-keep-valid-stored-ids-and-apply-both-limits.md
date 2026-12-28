# 220 — Keep valid stored IDs and apply both limits

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Mix valid and malformed entries, duplicates and excess IDs. Preserve order and enforce three comparisons and thirty saved offers.

## Requirements

- [L2-041](../specs/L2.md#l2-041-corrupted-or-outdated-stored-state) — Corrupted or outdated stored state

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-041.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Stored invalid IDs, an invalid timestamp, repeated items with later dates and more valid IDs than either list accepts. The comparison retained the first three unique offers. The ticket retained the first 30 with their original timestamps and order after reload. Disabling the capacity slice failed the check.
