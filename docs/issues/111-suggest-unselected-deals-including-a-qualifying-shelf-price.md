# 111 — Suggest unselected deals including a qualifying shelf price

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep up to five unselected offers including a shelf price at or below the winner. Skip unavailable offers and stop at three selections.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [030](030-add-undo-and-complete-comparison-suggestions.md). Check L2-024.6, L2-035.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The original list returned only two suggestions. It now gives five, includes both lower and equal shelves, replaces chosen offers and disappears at three selections. The design, nine affected mocks and all reference checks pass.
