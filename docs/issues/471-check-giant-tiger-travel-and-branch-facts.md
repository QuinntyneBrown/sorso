# 471 — Check Giant Tiger travel and branch facts

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Record the sourced address, contact, hours and travel measurements, including ranges from the anchor. Identify any missing evidence before publishing data.

## Requirements

- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)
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

- Part of [061](061-add-giant-tiger-and-shoppers-drug-mart.md). Check L2-023.1, L2-023.2, L2-035.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [468](468-record-the-giant-tiger-branch.md).
