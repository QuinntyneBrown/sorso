# 484 — Check proposal links and flyer windows

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Reject a missing or invalid source link or an incomplete flyer window with a record-specific reason.

## Requirements

- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema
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

- Part of [064](064-propose-a-price-refresh-for-review.md). Check L2-031.2, L2-031.3, L2-035.2.
- Depends on [063](063-decide-how-prices-are-refreshed-automatically.md), [006](006-test-the-catalog-tools-and-the-browser.md), [483](483-read-one-approved-source-into-a-proposal.md).
