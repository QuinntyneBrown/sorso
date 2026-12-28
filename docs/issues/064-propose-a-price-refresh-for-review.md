# 064 — Propose a price refresh for review

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 3 days

## Goal

A maintainer runs or is sent a proposed catalog change with sources, and approves it before publishing.

## Requirements

- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema
- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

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

- **Depends on the owner decision in the previous issue**, including any account it needs.
- README "Not done yet": automatic price refresh. An unknown pack size stays `unsized`; nothing is published without review. Re-split if the chosen approach is larger.
- Depends on 063, 006.
