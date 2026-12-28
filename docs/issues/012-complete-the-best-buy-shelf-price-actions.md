# 012 — Complete the best buy: shelf price actions, score and saving

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days

## Goal

A shopper can call or open the store with the lower shelf price, see the score, and trust every figure beside the best buy.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection
- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-003](../specs/L2.md#l2-003-saving-against-the-usual-price) — Saving against the usual price
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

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

- Add a call link and a dossier control to the shelf note (L2-002.5) and a score control (L2-002.6).
- A shelf price equal to the best buy must show too (L2-001.5).
- The shelf note has no date or source (L2-029.1) and says "in Toronto stores" as fixed text (`hero/hero.html:34`); render the offer caveat instead.
- L2-003.1 also gives the usual price as $3.48 per 24 x 500 mL; the app and the mock show $0.29/L only. Confirm which is meant and align L2 or the page.
- Depends on 011.
