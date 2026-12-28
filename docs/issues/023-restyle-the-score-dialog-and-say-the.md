# 023 — Restyle the score dialog and say the kinds are scored apart

**Status:** Open · **Type:** Slice · **Journey:** J07 · **Effort:** 1 day

## Goal

"How this is scored" takes the new look and says still and sparkling water are scored apart.

## Requirements

- [L2-015](../specs/L2.md#l2-015-score-explanation-and-tie-breaks) — Score explanation and tie-breaks

## Design

- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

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
- `score-dialog/score-dialog.html` never says it (L2-015.3). Mocks: `dialogs/score/`.
- Depends on 008.
