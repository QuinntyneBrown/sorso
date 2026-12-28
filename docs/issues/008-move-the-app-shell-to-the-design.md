# 008 — Move the app shell to the design system

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 3 days

## Goal

Header, navigation, unit switch, theme control, footer, skip link and base type take the new look in light and dark.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens
- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation
- [L2-042](../specs/L2.md#l2-042-theme-choice) — Theme choice
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Switch `frontend/angular.json` to `docs/design-system/tokens/tokens.css` and the system components. Old and new styles coexist until the old ones are removed, within the 30 KB CSS budget and the 8 KB component budget; raising a budget is an owner decision.
- Add tests for theme choice, navigation counts, `aria-current` and the build line.
- Depends on 002.
