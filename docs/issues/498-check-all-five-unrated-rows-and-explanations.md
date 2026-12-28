# 498 — Check all five unrated rows and explanations

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Open the reason for a shelf, unsized, upcoming, expired and stale row. Match the visible Not rated label to its own explanation.

## Requirements

- [L2-014](../specs/L2.md#l2-014-il-sorso-score) — Il Sorso score

## Design

- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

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

- Check L2-014.3. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Opened each of five unrated rows, checked its reason, excluded a numeric score and returned to its control. Substituting the wrong stale explanation failed the test.
