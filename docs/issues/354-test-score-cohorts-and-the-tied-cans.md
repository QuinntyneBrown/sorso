# 354 — Test score cohorts and the tied cans

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check each still price component, both cans, a single eligible offer and the cohort after an expiry.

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-012.1, L2-012.2, L2-012.3, L2-012.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified both still scores for price, the exact half credit of the two tied cans, a singleton and all surviving prices after expiry. Removing half credit failed the test.
