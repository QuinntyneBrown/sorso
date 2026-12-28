# 496 — Keep scores stable across filters and units

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify every score after a unit change and the three remaining scores when filtering down to cans.

## Requirements

- [L2-012](../specs/L2.md#l2-012-il-sorso-price-component) — Il Sorso price component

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

- Check L2-012.4. Use the same catalog throughout both interactions.

## Done

Both score groups held all nine values after a unit change. The three remaining cans kept their original values under a filter and a second unit. Making the case unit drop scores failed the test.
