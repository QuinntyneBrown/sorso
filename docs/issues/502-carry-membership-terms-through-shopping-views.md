# 502 — Carry membership terms through shopping views

**Status:** Completed · **Type:** Slice · **Journey:** J21 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Follow one conditioned offer from the leaderboard to the deal, comparison and ticket. Check that its membership condition stays beside its price.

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

- Check L2-035.4. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Followed a test-only condition beside the winning price, on its row, deal, comparison and saved ticket. It stayed off the other offer. Removing it from the comparison column failed the check.
