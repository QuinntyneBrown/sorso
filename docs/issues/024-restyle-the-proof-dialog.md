# 024 — Restyle the proof dialog

**Status:** Completed · **Type:** Epic · **Journey:** J15 · **Effort:** 0.175 days

## Goal

The proof of a price shows as the designed receipt.

## Requirements

- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [282 — Show flyer proof as a receipt](282-show-flyer-proof-as-a-receipt.md)
- [x] [283 — Show shelf and unsized proof variants](283-show-shelf-and-unsized-proof-variants.md)
- [x] [284 — Verify receipt source destinations](284-verify-receipt-source-destinations.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `dialogs/proof/`. Test each variant and the source link (L2-029.2-4).
- Depends on 008.
