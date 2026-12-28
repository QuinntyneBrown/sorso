# 256 — Place the winning store and condition at the price

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Group store, branch, pack and any member condition with the headline. Keep tied-store information and estimates visible.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [011](011-restyle-the-best-buy.md). Check L2-002.1, L2-002.7.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [255](255-set-the-winner-price-at-the-waterline.md).

## Done

The pack quantity, total and per-bottle price stay with the product, branch and drive at both widths. Checked unit switching, conditional terms, alternate winner, tied stores and text spacing.
