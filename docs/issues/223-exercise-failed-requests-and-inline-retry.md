# 223 — Exercise failed requests and inline retry

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Route 404, 500, network failure, invalid JSON and timeout separately. Restore the catalog and verify retry succeeds in the same document.

## Requirements

- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-046.1, L2-046.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Covered 404, 500, failed transport, invalid JSON and the ten-second timeout. Each attempt produced one bounded diagnostic, no price and an inline retry. A successful second request restored prices in the same document. Changing the shared failure heading broke the check.
