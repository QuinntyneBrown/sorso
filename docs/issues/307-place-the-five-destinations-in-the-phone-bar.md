# 307 — Place the five destinations in the phone bar

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Switch below 768px. Keep all five links at least 44px square, the bottom safe area clear and the active destination apparent.

## Requirements

- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation

## Design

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-063.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [305](305-place-the-sorso-home-mark-in-the-header.md).

## Done

Checked 360px, 767px and 768px. The five fixed links meet the target size, one navigation is exposed and its active state changes with the route. Scrolling to the bottom leaves the footer above the bar.
