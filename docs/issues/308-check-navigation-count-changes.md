# 308 — Check navigation count changes

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Compare, save then remove an offer. Check visible counts and accessible link names on each side of 768px.

## Requirements

- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-063.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [306](306-mark-the-active-header-link.md), [307](307-place-the-five-destinations-in-the-phone-bar.md).

## Done

Saved and compared the same offer. Checked the visible and accessible counts and their removal on both sides of 768px and at 320, 360 and 1280px. Fixed the compressed tablet links and narrow phone labels.
