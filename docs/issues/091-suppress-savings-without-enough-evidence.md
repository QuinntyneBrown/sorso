# 091 — Suppress savings without enough evidence

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check fewer than three eligible offers and nonpositive savings after rounding. Neither state claims a discount.

## Requirements

- [L2-003](../specs/L2.md#l2-003-saving-against-the-usual-price) — Saving against the usual price
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- Part of [012](012-complete-the-best-buy-shelf-price-actions.md). Check L2-003.2, L2-003.3, L2-035.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
