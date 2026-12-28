# 497 — Check that score explanations describe value

**Status:** Open · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Read every score explanation and both score states. Check that the components refer only to price, distance and age and make no taste or quality claim.

## Requirements

- [L2-013](../specs/L2.md#l2-013-il-sorso-proximity-and-freshness-components) — Il Sorso proximity and freshness components

## Design

- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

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

- Check L2-013.3. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).
