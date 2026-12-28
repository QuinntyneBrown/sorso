# 305 — Place the sorso home mark in the header

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the header layout and use the design’s wordmark. Check the accessible home link, theme and fit at phone and desktop sizes.

## Requirements

- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation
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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-063.1, L2-050.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [304](304-set-the-shared-type-and-page-width.md).

## Done

Reused the mock’s sorso drawing with its theme colours. Verified the home link, header and wordmark heights at 360, 768 and 1280px, the compact sticky bar, theme change and return home. The mark was missing before this check.
