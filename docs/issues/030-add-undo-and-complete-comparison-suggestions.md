# 030 — Add Undo and complete comparison suggestions

**Status:** Open · **Type:** Slice · **Journey:** J11 · **Effort:** 2 days

## Goal

A removed or cleared comparison can be undone, and up to 5 offers are suggested, including a lower shelf price.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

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

- L2-024.4 and L2-024.6; refusal text exactly as L2-024.2. Mocks: `removed.html`, `cleared.html`.
- Depends on 029.
