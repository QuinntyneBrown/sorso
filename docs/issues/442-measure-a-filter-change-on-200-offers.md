# 442 — Measure a filter change on 200 offers

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Match the rows, visible count, announced count and filter close label in 100 ms. Check the next paint at 4× CPU slowdown.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters
- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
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

- Part of [057](057-measure-load-and-interaction-performance.md). Check L2-016.6, L2-018.6, L2-053.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [433](433-record-the-performance-measurement-tool.md), [440](440-build-an-isolated-200-offer-performance-fixture.md).
