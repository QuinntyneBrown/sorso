# 501 — Recalculate savings and counts after a catalog change

**Status:** Completed · **Type:** Slice · **Journey:** J21 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use a reduced fixture to check the current count, median and savings in the same run. Derive each expectation independently from the remaining records.

## Requirements

- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- Check L2-035.3. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Compared the full catalog with a reduced catalog on reload. The 16 offers became 14, the sample fell from seven to five and the median moved from $3.48 to $3.99. The new savings percentage matched the independent calculation. Replacing the median sample label failed the check.
