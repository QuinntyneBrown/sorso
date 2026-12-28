# 139 — Date availability claims in the guide

**Status:** Open · **Type:** Slice · **Journey:** J14 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use current catalog evidence for the named brands and stores. Remove claims without evidence when the data changes.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [037](037-finish-the-guide-folding-topics-all-seven.md). Check L2-028.4, L2-035.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
