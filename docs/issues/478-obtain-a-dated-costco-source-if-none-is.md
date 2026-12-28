# 478 — Obtain a dated Costco source if none is public

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

If public evidence is inadequate, require owner-supplied, shareable source evidence with an applicable date and pack. Never ask for credentials.

## Requirements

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

- Part of [062](062-add-an-ontario-costco-price.md). Check L2-035.1, L2-035.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [477](477-check-for-ontario-warehouse-price-evidence.md).
- Requires the owner input described in [062](062-add-an-ontario-costco-price.md). Leave open until the decision or evidence is recorded.
