# 040 — Understand budgets and exclusions

**Status:** Open · **Type:** Slice · **Journey:** J17 · **Effort:** 2 days

## Goal

A budget or bottle count is answered in whole packs, and "not cans" excludes cans and says so.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- L2-061.7. Add `budgetCents` and `exclude` to the query; today "not cans" reads as a request for cans. Mock: `excluded.html`.
- Depends on 004, 038.
