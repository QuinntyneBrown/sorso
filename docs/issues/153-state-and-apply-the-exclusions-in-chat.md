# 153 — State and apply the exclusions in chat

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Exclude the requested pack before selection and follow-up comparisons. State what was left out and handle no matches.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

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

- Part of [040](040-understand-budgets-and-exclusions.md). Check L2-061.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md), [152](152-parse-exclusions-independently-of-positive-filters.md).

## Done

A $5 sparkling search without cans filters before the first two are selected. Comparison keeps both constraints. A Metro follow-up finds no match. Excluding Selection leaves Eska.
