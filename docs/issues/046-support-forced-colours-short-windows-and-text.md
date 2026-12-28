# 046 — Support forced colours, short windows and text spacing

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 2 days

## Goal

Chosen controls stay distinct in forced colours, sticky bars release in short windows, and text can be spaced out.

## Requirements

- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility
- [L2-049](../specs/L2.md#l2-049-motion-and-language) — Motion and language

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

- No rule handles `forced-colors` or a height of 500px or less (L2-048.7-8). Test L2-048.5, target sizes and motion (L2-048.3, L2-049).
- Depends on 045.
