# 434 — Collect five fresh production navigations

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Start with an empty cache and compressed responses. Apply the specified latency, bandwidth and CPU slowdown, keeping independent phone and desktop medians.

## Requirements

- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [057](057-measure-load-and-interaction-performance.md). Check L2-052.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [433](433-record-the-performance-measurement-tool.md).
