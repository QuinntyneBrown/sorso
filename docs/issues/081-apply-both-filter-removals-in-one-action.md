# 081 — Apply both filter removals in one action

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

In the two-filter no-results state, name the pair, count and lowest price. Activate the suggestion to remove just those choices and focus the results.

## Requirements

- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [022](022-offer-pairs-of-filters-to-remove-when.md). Check L2-044.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [080](080-find-pairs-of-filters-that-restore-results.md).
