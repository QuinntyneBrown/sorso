# 309 — Restyle the unit switches

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the segmented price controls with a distinct checked option. Keep arrow key navigation and one announcement.

## Requirements

- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation
- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-063.1, L2-008.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [305](305-place-the-sorso-home-mark-in-the-header.md).

## Done

Replaced simulated radios with a native group. Checked the selected segment in both themes, 44px targets at 360px, focus, Enter and arrow navigation, one announcement per choice and navigation counts at narrow widths.
