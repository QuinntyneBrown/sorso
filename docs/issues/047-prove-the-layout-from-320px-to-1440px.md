# 047 — Prove the layout from 320px to 1440px

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 2 days

## Goal

Every view fits at every listed width, at 200% zoom and through rotation.

## Requirements

- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout
- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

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

- L2-051 (including safe areas and open dialogs across breakpoints) and L2-048.4.
- Depends on 045.
