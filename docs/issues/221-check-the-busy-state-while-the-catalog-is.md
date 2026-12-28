# 221 — Check the busy state while the catalog is delayed

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Hold the response and verify one announcement, no false price, no movement with reduced motion and a stable handoff to content.

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-043.1, L2-043.2, L2-043.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Held the catalog at 360px and 1280px, verified one loading status, a busy region, price-free placeholders and no animation under reduced motion. On release the status changed once and the measured layout shift stayed at or below 0.1. Removing the announcement broke the test. The throttled performance run remains separate.
