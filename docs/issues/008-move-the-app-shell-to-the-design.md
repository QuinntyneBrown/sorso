# 008 — Move the app shell to the design system

**Status:** Completed · **Type:** Epic · **Journey:** J20 · **Effort:** 0.7 days

## Goal

Header, navigation, unit switch, theme control, footer, skip link and base type take the new look in light and dark.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens
- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation
- [L2-042](../specs/L2.md#l2-042-theme-choice) — Theme choice
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [304 — Set the shared type and page width](304-set-the-shared-type-and-page-width.md)
- [x] [305 — Place the sorso home mark in the header](305-place-the-sorso-home-mark-in-the-header.md)
- [x] [306 — Mark the active header link](306-mark-the-active-header-link.md)
- [x] [307 — Place the five destinations in the phone bar](307-place-the-five-destinations-in-the-phone-bar.md)
- [x] [308 — Check navigation count changes](308-check-navigation-count-changes.md)
- [x] [309 — Restyle the unit switches](309-restyle-the-unit-switches.md)
- [x] [310 — Restyle the theme control](310-restyle-the-theme-control.md)
- [x] [311 — Check theme selection at first paint](311-check-theme-selection-at-first-paint.md)
- [x] [312 — Use the sorso footer](312-use-the-sorso-footer.md)
- [x] [313 — Check the build and data line](313-check-the-build-and-data-line.md)
- [x] [314 — Style the skip link](314-style-the-skip-link.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Switch `frontend/angular.json` to `docs/design-system/tokens/tokens.css` and the system components. Old and new styles coexist until the old ones are removed, within the 30 KB CSS budget and the 8 KB component budget; raising a budget is an owner decision.
- Add tests for theme choice, navigation counts, `aria-current` and the build line.
- Depends on 002.
