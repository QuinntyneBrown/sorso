# 012 — Complete the best buy: shelf price actions, score and saving

**Status:** Completed · **Type:** Epic · **Journey:** J01 · **Effort:** 0.5 days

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

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [085 — Keep an equal shelf price beside the winner](085-keep-an-equal-shelf-price-beside-the-winner.md)
- [x] [086 — Show the actual shelf caveat and proof](086-show-the-actual-shelf-caveat-and-proof.md)
- [x] [087 — Call the store from the shelf note](087-call-the-store-from-the-shelf-note.md)
- [x] [088 — Open the shelf store from the best buy](088-open-the-shelf-store-from-the-best-buy.md)
- [x] [089 — Open the score from the best buy](089-open-the-score-from-the-best-buy.md)
- [x] [090 — Show the usual case price beside the saving](090-show-the-usual-case-price-beside-the-saving.md)
- [x] [091 — Suppress savings without enough evidence](091-suppress-savings-without-enough-evidence.md)
- [x] [092 — Check best buy eligibility and tied stores](092-check-best-buy-eligibility-and-tied-stores.md)
- [x] [093 — Check membership terms beside the winning price](093-check-membership-terms-beside-the-winning-price.md)

## Notes

- Add a call link and a dossier control to the shelf note (L2-002.5) and a score control (L2-002.6).
- A shelf price equal to the best buy must show too (L2-001.5).
- The shelf note has no date or source (L2-029.1) and says "in Toronto stores" as fixed text (`hero/hero.html:34`); render the offer caveat instead.
- L2-003.1 also gives the usual price as $3.48 per 24 x 500 mL; the app and the mock show $0.29/L only. Use both amounts as required by L2 and align the design and page.
- Apply these behaviours to the existing view. Keep them in the restyle tracked by [011](011-restyle-the-best-buy.md).
