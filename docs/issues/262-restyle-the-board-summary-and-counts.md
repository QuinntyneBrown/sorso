# 262 — Restyle the board summary and counts

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the leaderboard heading and live count from the mock. Verify the default 16 offers and eight stores come from the fixture.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Check L2-005.1, L2-007.1, L2-050.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md).

## Done

The 16-offer breakdown remains live as the unit changes. The eight checked stores come from the city tally. At 360px the heading uses the 44px display size and the status stays visible.
