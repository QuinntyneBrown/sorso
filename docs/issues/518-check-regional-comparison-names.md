# 518 — Check regional comparison names

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Compare a regional branch with a local one. Include the qualifier once in the heading and verdict and keep it visible in the score explanation.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content
- [L2-014](../specs/L2.md#l2-014-il-sorso-score) — Il Sorso score

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)
- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Check L2-005.4. Follow-up to [269](269-check-store-exclusions-and-audit-notes.md). Exercise regional status in the intercepted test catalog only.

## Done

A regional Metro alongside a local Food Basics gets one qualifier in its heading and in the price difference. Its score dialog names the same branch and focus returns to the score control. Removing the qualifier triggered the regression test.
