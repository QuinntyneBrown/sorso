# 301 — Check calculator limits and literal markup

**Status:** Open · **Type:** Slice · **Journey:** J06 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Exercise each upper and lower boundary and invalid text in the browser. Invalid input never produces a price.

## Requirements

- [L2-011](../specs/L2.md#l2-011-calculator-validation-and-recovery) — Calculator validation and recovery

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-011.4, L2-011.5.
- Depends on [013](013-add-one-dollar-buys.md), [300](300-connect-calculator-errors-to-the-affected-fields.md).
