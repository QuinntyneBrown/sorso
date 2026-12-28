# 045 — Remove the old stylesheets

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 1 day

## Goal

Colour, spacing and type come from the design system tokens only.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Delete `frontend/src/styles/`, scan for utility frameworks and stray values (L2-050.2), and update the status notes in the design system and mocks READMEs.
- Depends on 009, 012, 015, 016, 017, 019, 021, 027, 028, 031, 033, 035, 037, 038, 043.
