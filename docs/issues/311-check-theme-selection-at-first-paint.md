# 311 — Check theme selection at first paint

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Test changes to the system choice with no override. On reload preserve an explicit selection through the first rendered frame.

## Requirements

- [L2-042](../specs/L2.md#l2-042-theme-choice) — Theme choice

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-042.1, L2-042.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [310](310-restyle-the-theme-control.md).

## Done

Switched the emulated preference before and after an explicit choice. Held the main script to check the initial canvas, then verified the saved theme on every frame through the first render of the theme control. Ignoring the stored theme failed the check.
