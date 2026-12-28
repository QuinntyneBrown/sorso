# 085 — Keep an equal shelf price beside the winner

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Exercise lower, equal and dearer still shelf prices. Include equality without ranking the shelf offer or calling it a saving.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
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

- Part of [012](012-complete-the-best-buy-shelf-price-actions.md). Check L2-001.5, L2-035.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The fixture’s equal Superstore observation was missing with a strict less-than comparison. Both qualifying observations now survive together and the equal one remains when the lower one is absent. The dearer shelf prices stay out and neither shelf offer is a tied flyer. The note and its proof follow in #086.
