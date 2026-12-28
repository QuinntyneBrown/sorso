# 086 — Show the actual shelf caveat and proof

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Render the catalog caveat with its checked date and source. Verify the note follows a change of offer.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)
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

- Part of [012](012-complete-the-best-buy-shelf-price-actions.md). Check L2-002.5, L2-029.1, L2-035.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The browser first found no shelf sources. It now checks both qualifying observations and, after removing the winning flyer, the distinct national observation and its date. The home and banner mocks repeat the evidence for the equal price.
