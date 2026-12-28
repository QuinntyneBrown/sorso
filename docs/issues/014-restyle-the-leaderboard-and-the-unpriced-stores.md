# 014 — Restyle the leaderboard and the unpriced stores

**Status:** Completed · **Type:** Epic · **Journey:** J03 · **Effort:** 0.575 days

## Goal

Ranked, unranked, lapsed and upcoming offers and stores with no price take the new offer rows.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [262 — Restyle the board summary and counts](262-restyle-the-board-summary-and-counts.md)
- [x] [263 — Apply the ranked row grid](263-apply-the-ranked-row-grid.md)
- [x] [264 — Stack a ranked row on phones](264-stack-a-ranked-row-on-phones.md)
- [x] [265 — Restyle expanded row facts and actions](265-restyle-expanded-row-facts-and-actions.md)
- [x] [266 — Restyle shelf and unsized rows](266-restyle-shelf-and-unsized-rows.md)
- [x] [267 — Distinguish expired, stale and upcoming rows](267-distinguish-expired-stale-and-upcoming-rows.md)
- [x] [268 — Style the stores with no current price](268-style-the-stores-with-no-current-price.md)
- [x] [269 — Check store exclusions and audit notes](269-check-store-exclusions-and-audit-notes.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/leaderboard/`. Add tests for counts, unpriced stores and the two store notes (L2-005, L2-007).
- Depends on 008.
