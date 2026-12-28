# 487 — Validate the proposed catalog without publishing

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Build and validate the proposed records in isolation. On failure leave the current source and output intact.

## Requirements

- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog

## Design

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

- Part of [064](064-propose-a-price-refresh-for-review.md). Check L2-034.1, L2-034.2, L2-034.3.
- Depends on [063](063-decide-how-prices-are-refreshed-automatically.md), [006](006-test-the-catalog-tools-and-the-browser.md), [484](484-check-proposal-links-and-flyer-windows.md), [485](485-keep-unconfirmed-shelf-proposals-unranked.md), [486](486-keep-unknown-proposal-sizes-unsized.md).
