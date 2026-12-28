# 083 — Keep unranked offers last when sorting by drive

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the fixture endpoints for the closest sort and check that the filtered offers stay the same, with unranked prices last.

## Requirements

- [L2-017](../specs/L2.md#l2-017-sorting) — Sorting

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Part of [021](021-list-still-and-sparkling-apart-when-sorted.md). Check L2-017.2, L2-017.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
