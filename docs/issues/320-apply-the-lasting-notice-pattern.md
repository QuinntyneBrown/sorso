# 320 — Apply the lasting notice pattern

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Place offline, stale and unsaved conditions above the content on every route, with the right action and explanation of what still works.

## Requirements

- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Part of [009](009-restyle-notices-and-toasts-and-finish-their.md). Check L2-064.4, L2-046.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

On seven direct routes the three active notices precede the header. Only unsaved choices has a dismissal action. Verified the dated warning and the scope of offline access.
