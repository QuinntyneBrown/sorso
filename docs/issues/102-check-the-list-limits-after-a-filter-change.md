# 102 — Check the list limits after a filter change

**Status:** Open · **Type:** Slice · **Journey:** J03 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Hide redundant controls for small sets. Verify the counts recover when filters clear and the two controls act independently.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking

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

- Part of [016](016-shorten-the-leaderboard-with-show-all.md). Check L2-006.6, L2-006.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [100](100-start-with-five-ranked-rows.md), [101](101-keep-qualifying-shelf-prices-in-the-short-list.md).
