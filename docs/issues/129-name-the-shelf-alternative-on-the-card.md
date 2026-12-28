# 129 — Name the shelf alternative on the card

**Status:** Completed · **Type:** Slice · **Journey:** J13 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Show the same qualifying observation on the card with its proof. A shelf card itself carries the warning.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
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

- Part of [035](035-complete-sharing-shelf-price-list-compare-and.md). Check L2-027.6, L2-035.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [128](128-add-the-shelf-alternative-to-shared-text.md).

## Done

The best buy card went from zero shelf notes to two. At 360px it names both stores, distinguishes the match and links to each dated observation. The shelf card itself shows the caveat and asks for confirmation both on the page and in the captured share.
