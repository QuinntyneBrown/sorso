# 274 — Restyle the no-match choices

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the empty-result copy and link pattern to single and paired removals, including the lowest amount, count and accessible focus recovery.

## Requirements

- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states

## Design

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

- Part of [018](018-restyle-the-filters-chips-and-no-match.md). Check L2-044.1, L2-044.2, L2-044.4.
- Depends on [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md).
