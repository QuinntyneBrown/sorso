# 014 — Restyle the leaderboard and the unpriced stores

**Status:** Open · **Type:** Slice · **Journey:** J03 · **Effort:** 3 days

## Goal

Ranked, unranked, lapsed and upcoming offers and stores with no price take the new offer rows.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/leaderboard/`. Add tests for counts, unpriced stores and the two store notes (L2-005, L2-007).
- Depends on 008.
