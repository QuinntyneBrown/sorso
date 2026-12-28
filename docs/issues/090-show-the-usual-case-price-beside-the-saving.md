# 090 — Show the usual case price beside the saving

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Display the median in both 24 × 500 mL and per litre terms. Verify the seven-price sample and 5.5% saving from the fixture.

## Requirements

- [L2-003](../specs/L2.md#l2-003-saving-against-the-usual-price) — Saving against the usual price
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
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

- Part of [012](012-complete-the-best-buy-shelf-price-actions.md). Check L2-003.1, L2-035.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The saving gave only the litre price. The browser now sees 5.5% below $3.48 for 24 × 500 mL, with $0.29/L or $0.15/500 mL from the same median of seven. L2-003.1 resolves the previous content discrepancy in favour of both figures.
