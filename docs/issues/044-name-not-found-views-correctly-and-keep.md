# 044 — Name not-found views correctly and keep focus after the dossier

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 1 day

## Goal

The document title and focus match the view a shopper lands on.

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation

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

- An unknown store keeps the title "Best Buy of the Week"; an unknown offer keeps "Deal card" (L2-047.6).
- `route-focus.ts` skips every move away from `/store/...`; check that "Deal card" from the dossier focuses the new heading.
- Depends on 043.
