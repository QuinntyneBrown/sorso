# 034 — Restyle the deal card and copy dialog

**Status:** Open · **Type:** Epic · **Journey:** J13 · **Effort:** 0.225 days

## Goal

The deal card shows as the designed poster.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [340 — Lay out the current flyer poster](340-lay-out-the-current-flyer-poster.md)
- [ ] [341 — Show poster caveats and old prices](341-show-poster-caveats-and-old-prices.md)
- [ ] [342 — Place share and copy actions on the poster](342-place-share-and-copy-actions-on-the-poster.md)
- [ ] [343 — Style the manual copy dialog](343-style-the-manual-copy-dialog.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/deal/`, `dialogs/copy-deal/`.
- Depends on 008.
