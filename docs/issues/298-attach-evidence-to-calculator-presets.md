# 298 — Attach evidence to calculator presets

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Each preset fills from the current catalog and shows the exact check date and source. Switching back to typed data removes the preset attribution.

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [028](028-turn-the-truth-calculator-into-a-sentence.md). Check L2-010.4.
- Depends on [013](013-add-one-dollar-buys.md), [295](295-switch-between-individual-sizes-and-total-volume.md).

## Done

Both dated examples fill the exact pack price and total mL with their listing. Editing the price removes the source even if the same numbers are retyped.
