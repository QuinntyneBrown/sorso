# 035 — Complete sharing: shelf price, list, compare and copy

**Status:** Open · **Type:** Slice · **Journey:** J13 · **Effort:** 1.5 days

## Goal

A shared best buy names any lower shelf price, and the card can save, compare and copy the deal.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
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

- `buildShareData` has no lower shelf price (L2-027.6).
- Missing from the templates, present in mocks: "Add to list", "Compare" and "Copy deal text".
- Test each share outcome and the unknown card (L2-027).
- Depends on 034.
