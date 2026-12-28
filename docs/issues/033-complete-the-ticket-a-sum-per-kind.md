# 033 — Complete the ticket: a sum per kind and visible warnings

**Status:** Open · **Type:** Slice · **Journey:** J12 · **Effort:** 1.5 days

## Goal

The ticket compares still with still and sparkling with sparkling, and visibly marks lapsed lines.

## Requirements

- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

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

- One stub for each kind with two or more prices (L2-026.8); today all are compared together.
- "Not a current price" is screen-reader only (L2-026.4).
- Add the lower shelf price line from the mocks.
- Depends on 032.
