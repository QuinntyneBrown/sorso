# 314 — Style the skip link

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Tab into the visible skip link and follow it to the main content, clear of the header. Verify both themes.

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-047.3, L2-050.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [304](304-set-the-shared-type-and-page-width.md).

## Done

First Tab revealed the skip link at 360 and 1280 pixels in dark and light. Enter focused main below the header on home and Guide without leaving the current page.
