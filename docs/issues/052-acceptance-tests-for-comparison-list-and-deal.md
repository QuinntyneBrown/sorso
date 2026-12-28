# 052 — Acceptance tests for comparison, list and deal card

**Status:** Open · **Type:** Slice · **Journey:** J12 · **Effort:** 2 days

## Goal

Limits, restore, undo, lapsed and unlisted offers are proven.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection
- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content
- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)
- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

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

- Only criteria not already traced by earlier issues.
- Depends on 045.
