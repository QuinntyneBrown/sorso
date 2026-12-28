# 005 — Cover conversion, status and score rules with unit tests

**Status:** Completed · **Type:** Epic · **Journey:** J16 · **Effort:** 0.525 days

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

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [348 — Test the opening and closing instants of a flyer](348-test-the-opening-and-closing-instants-of-a.md)
- [x] [349 — Check the shelf cutoff and a new observation](349-check-the-shelf-cutoff-and-a-new-observation.md)
- [x] [350 — Keep an older flyer through its last day](350-keep-an-older-flyer-through-its-last-day.md)
- [x] [351 — Compare one instant in four browser time zones](351-compare-one-instant-in-four-browser-time-zones.md)
- [x] [352 — Check every exact conversion and half-cent](352-check-every-exact-conversion-and-half-cent.md)
- [x] [353 — Check both sides of each calculator limit](353-check-both-sides-of-each-calculator-limit.md)
- [x] [354 — Test score cohorts and the tied cans](354-test-score-cohorts-and-the-tied-cans.md)
- [x] [355 — Test distance and freshness cutoffs](355-test-distance-and-freshness-cutoffs.md)
- [x] [356 — Check every score by offer on two dates](356-check-every-score-by-offer-on-two-dates.md)
- [x] [357 — Break tied scores by each specified key](357-break-tied-scores-by-each-specified-key.md)

## Notes

- L2-009 table; both sides of every L2-011 limit.
- First-day boundary, daylight saving on 2027-03-14, slow device clock and four device time zones (L2-032, L2-033).
- The nine fixture scores, the tied pair, distance and age limits and every tie-break (L2-012 to L2-015).
- Depends on 002.
