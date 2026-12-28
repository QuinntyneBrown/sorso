# 190 — Keep offline preparation out of the initial transfer

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Defer other routes until the shopper starts using the site, then prepare them during idle time. Compare the actual compressed script requests before interaction to the budget and verify preparation still completes.

## Requirements

- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)
- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- The automatic idle imports download 193 KB of JavaScript on the fixture before a single action. Keep the 150 KB limit unchanged. Preserve loaded content after losing connectivity.
