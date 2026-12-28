# 269 — Check store exclusions and audit notes

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check outside labels, exclude closed stores and keep the two chain notes out of measured stores and ranked offers.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Part of [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Check L2-005.4, L2-005.5, L2-007.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md).

## Done

The two catalog notes remain available outside the eight measured stores and 16 offers. A closed branch drops out of counts, filters, shopping rows and radar. A regional store has a qualified name on its rows, control, pin and dossier.
