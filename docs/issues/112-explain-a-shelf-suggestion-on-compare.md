# 112 — Explain a shelf suggestion on Compare

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Name the store, actual price and caveat in the suggestion. Make the check date and source available.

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
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [030](030-add-undo-and-complete-comparison-suggestions.md). Check L2-024.6, L2-035.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [111](111-suggest-unselected-deals-including-a-qualifying-shelf-price.md).

## Done

The phone test first found no price as sold. Both shelf suggestions now give the 24-bottle price, warning, dated source and store-specific accessible description. Switching to bottles leaves the listed case price intact. Ten updated mock states and all three reference checks pass.

The full run exposed a race when revealing the radar. The shared page object waits for the preceding leaderboard to finish drawing before scrolling. This preserves the viewport check.
