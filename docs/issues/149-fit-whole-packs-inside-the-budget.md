# 149 — Fit whole packs inside the budget

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Compute whole advertised packs and their exact total. Check an exact fit and a budget below the price of one pack.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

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

- Part of [040](040-understand-budgets-and-exclusions.md). Check L2-061.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md), [148](148-recognize-a-budget-in-cents.md).

## Done

Checked budgets one cent below a pack and two packs, exact fits and a remainder. Cans and 1 L singles keep their units. A volume range or missing size yields no guessed bottle count.
