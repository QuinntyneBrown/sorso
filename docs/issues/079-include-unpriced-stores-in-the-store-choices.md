# 079 — Include unpriced stores in the store choices

**Status:** Open · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

List every open store, including Costco with zero matches. Disable empty choices and preserve the active selection when other filters change.

## Requirements

- [L2-016](../specs/L2.md#l2-016-filters) — Filters

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Part of [020](020-correct-the-distance-and-store-filter-choices.md). Check L2-016.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
