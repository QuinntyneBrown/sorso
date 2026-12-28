# 031 — Give each kind of comparison its own verdict and show advertised prices

**Status:** Open · **Type:** Slice · **Journey:** J11 · **Effort:** 2 days

## Goal

The page names a winner only when the offers are alike and confirmed, and every column shows the advertised price.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Separate verdicts for two kinds of water, a lower shelf price and an unknown size (L2-025.4-6).
- Columns show the pack but never the advertised price (L2-025.1).
- Add the "One dollar buys" water level per column from the mocks.
- Depends on 029, 013.
