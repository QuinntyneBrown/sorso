# 296 — Show all unit amounts and the case difference

**Status:** Open · **Type:** Slice · **Journey:** J06 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Write the arithmetic for a pack and total volume. Verify the fixture examples for more, less and the same with dollars and percent.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.1, L2-010.2, L2-010.3.
- Depends on [013](013-add-one-dollar-buys.md), [295](295-switch-between-individual-sizes-and-total-volume.md).
