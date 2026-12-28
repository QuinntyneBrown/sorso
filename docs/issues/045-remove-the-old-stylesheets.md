# 045 — Remove the old stylesheets

**Status:** Open · **Type:** Epic · **Journey:** J20 · **Effort:** 0.475 days

## Goal

Colour, spacing and type come from the design system tokens only.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [378 — Scan app and reference styles for utility frameworks](378-scan-app-and-reference-styles-for-utility-frameworks.md)
- [ ] [379 — Check component colours and type against tokens](379-check-component-colours-and-type-against-tokens.md)
- [ ] [380 — Remove the remaining legacy component sheet](380-remove-the-remaining-legacy-component-sheet.md)
- [ ] [381 — Retire old tokens and unused fonts](381-retire-old-tokens-and-unused-fonts.md)
- [ ] [382 — Check spacing and BEM against the reference styles](382-check-spacing-and-bem-against-the-reference-styles.md)
- [ ] [383 — Reconcile the design adoption notes](383-reconcile-the-design-adoption-notes.md)

- [ ] [508 — Drop the unused control examples](508-drop-the-unused-control-examples.md)
- [ ] [509 — Trim old token declarations](509-trim-old-token-declarations.md)

## Notes

- Delete `frontend/src/styles/`, scan for utility frameworks and stray values (L2-050.2), and update the status notes in the design system and mocks READMEs.
- The old sheets remain until all view migrations listed in [380](380-remove-the-remaining-legacy-component-sheet.md) pass. The first two checks can run during migration.
