# 035 — Complete sharing: shelf price, list, compare and copy

**Status:** Completed · **Type:** Epic · **Journey:** J13 · **Effort:** 0.4 days

## Goal

A shared best buy names any lower shelf price, and the card can save, compare and copy the deal.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [128 — Add the shelf alternative to shared text](128-add-the-shelf-alternative-to-shared-text.md)
- [x] [129 — Name the shelf alternative on the card](129-name-the-shelf-alternative-on-the-card.md)
- [x] [130 — Save the offer from its deal card](130-save-the-offer-from-its-deal-card.md)
- [x] [131 — Compare the offer from its deal card](131-compare-the-offer-from-its-deal-card.md)
- [x] [132 — Offer a direct copy action on a card](132-offer-a-direct-copy-action-on-a-card.md)
- [x] [133 — Check native sharing and cancellation](133-check-native-sharing-and-cancellation.md)
- [x] [134 — Exercise both share fallbacks](134-exercise-both-share-fallbacks.md)
- [x] [135 — Exercise lapsed and unknown card links](135-exercise-lapsed-and-unknown-card-links.md)

## Notes

- `buildShareData` has no lower shelf price (L2-027.6).
- Missing from the templates, present in mocks: "Add to list", "Compare" and "Copy deal text".
- Test each share outcome and the unknown card (L2-027).
- Reuse these actions and the share payload in [034](034-restyle-the-deal-card-and-copy-dialog.md).
