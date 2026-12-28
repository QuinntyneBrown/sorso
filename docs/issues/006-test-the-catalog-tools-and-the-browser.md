# 006 — Test the catalog tools and the browser record guard

**Status:** Completed · **Type:** Slice · **Journey:** J21 · **Effort:** 2 days

## Goal

A maintainer refreshing prices can rely on validation and publishing to refuse bad data.

## Requirements

- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema
- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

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

- Repeated build gives identical bytes; each failing rule names record and field; counts for `--date 2026-12-31`; offline run.
- Newer minor and different major schema versions, and an invalid record affecting no figure (L2-038.2-3, L2-045.3).
- Depends on 002.

## Done

The new tests found gaps, now fixed. The build kept the typed order of keys inside a volume, so equal sources could give different bytes. A `null` record crashed validation before any record was named. The browser accepted an unknown verification, a flyer listing with no window, an unsized offer with a volume and a repeated offer id; one such record could become the best buy.

L2-045 stays Partial until [321](321-show-invalid-record-notices-on-direct-routes.md) shows the notice on other routes. L2-035 stays Partial: this issue checks only that publishing adds and fills nothing.
