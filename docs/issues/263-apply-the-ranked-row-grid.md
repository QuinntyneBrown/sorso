# 263 — Apply the ranked row grid

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Lay out rank, store, product and prices in the new row grid. Keep the existing data, attached controls and place numbers.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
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

- Part of [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Check L2-006.1, L2-006.2, L2-050.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md).

## Done

Checked the five tracks at 768px and 1280px, keeping rank, pack, checked date, source, proof, unit amount and disclosure on the same row. The first result has the winner marker and deeper water track.
