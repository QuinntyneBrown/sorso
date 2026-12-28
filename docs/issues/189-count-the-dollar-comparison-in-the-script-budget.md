# 189 — Count the dollar comparison in the script budget

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Count the immediately deferred comparison alongside the leaderboard and calculator. Verify the budget command includes the comparison and fails by name on an exceeded limit.

## Requirements

- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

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

- Covers L2-052.3 and L2-052.4. The comparison is deferred but loads immediately, just like the leaderboard.

## Done

The budget report first omitted one-dollar-buys. It now includes that bundle and all static dependencies. A test with a zero limit confirms the nonzero exit and the JavaScript diagnostic. Browser network coverage follows in #190.
