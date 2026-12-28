# 261 — Verify the winner fits before scrolling

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the headline, amount and store at 360×640 and 1280×720 in both themes. Remove retired winner-only rules with the final layout.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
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

- Part of [011](011-restyle-the-best-buy.md). Check L2-002.3, L2-050.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [257](257-place-the-countdown-on-the-waterline.md), [258](258-group-the-winner-actions-at-the-surface.md), [259](259-group-shelf-evidence-and-facts-below-the-surface.md).

## Done

At 360×640 and 1280×720 the heading, complete price scene and store clear both navigation bars and require no scrolling in light and dark. Moving the store below the viewport broke the check as expected.
