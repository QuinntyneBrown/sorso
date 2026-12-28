# 497 — Check that score explanations describe value

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Read every score explanation and both score states. Check that the components refer only to price, distance and age and make no taste or quality claim.

## Requirements

- [L2-013](../specs/L2.md#l2-013-il-sorso-proximity-and-freshness-components) — Il Sorso proximity and freshness components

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

- Check L2-013.3. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Read the still and sparkling breakdowns and the unrated shelf explanation. Verified the three components and rejected a deliberately introduced taste claim.
