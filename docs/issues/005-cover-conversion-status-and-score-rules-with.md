# 005 — Cover conversion, status and score rules with unit tests

**Status:** Open · **Type:** Slice · **Journey:** J16 · **Effort:** 2 days

## Goal

The exact numbers and date boundaries in L2 are proven, so later changes cannot silently move a price, status or score.

## Requirements

- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding
- [L2-011](../specs/L2.md#l2-011-calculator-validation-and-recovery) — Calculator validation and recovery
- [L2-012](../specs/L2.md#l2-012-il-sorso-price-component) — Il Sorso price component
- [L2-013](../specs/L2.md#l2-013-il-sorso-proximity-and-freshness-components) — Il Sorso proximity and freshness components
- [L2-014](../specs/L2.md#l2-014-il-sorso-score) — Il Sorso score
- [L2-015](../specs/L2.md#l2-015-score-explanation-and-tie-breaks) — Score explanation and tie-breaks
- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time
- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)
- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)
- [Offer status and Toronto time](../detailed-designs/catalog/offer-status/README.md)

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

- L2-009 table; both sides of every L2-011 limit.
- First-day boundary, daylight saving on 2027-03-14, slow device clock and four device time zones (L2-032, L2-033).
- The nine fixture scores, the tied pair, distance and age limits and every tie-break (L2-012 to L2-015).
- Depends on 002.
