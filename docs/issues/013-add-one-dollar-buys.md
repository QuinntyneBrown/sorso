# 013 — Add "One dollar buys"

**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days

## Goal

A shopper sees how many 500 mL bottles one dollar buys at the two cheapest still flyer prices.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Mocks: `pages/one-dollar/`. New `OneDollarBuys` component and `bottlesPerDollar` on exact fractions.
- Depends on 011.
