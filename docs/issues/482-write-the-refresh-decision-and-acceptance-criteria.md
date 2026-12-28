# 482 — Write the refresh decision and acceptance criteria

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Record the agreed decision, review step and numbered criteria for preparing a proposal, including behaviour for missing evidence.

## Requirements

- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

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

- Part of [063](063-decide-how-prices-are-refreshed-automatically.md). Check L2-034.2, L2-035.2.
- Depends on [480](480-record-permitted-catalog-sources.md), [481](481-record-where-price-proposals-may-run.md).
- Requires the owner input described in [063](063-decide-how-prices-are-refreshed-automatically.md). Leave open until the decision or evidence is recorded.
