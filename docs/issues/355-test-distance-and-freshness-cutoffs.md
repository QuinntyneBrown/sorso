# 355 — Test distance and freshness cutoffs

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check 1.77 km, the 20 km cap, today and seven days. Verify neither component drops below zero.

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-013.1, L2-013.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Proved the two distance boundaries and hundredth of a kilometre before the cutoff. Freshness retains one seventh through day six and falls to zero on day seven. Removing the distance floor failed the test.
