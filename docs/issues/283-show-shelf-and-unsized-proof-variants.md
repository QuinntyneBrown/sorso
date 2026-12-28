# 283 — Show shelf and unsized proof variants

**Status:** Completed · **Type:** Slice · **Journey:** J15 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the exact shelf caveat and the missing-size explanation. Keep the advertised price, without a made-up calculation.

## Requirements

- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [024](024-restyle-the-proof-dialog.md). Check L2-029.2, L2-029.3.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [282](282-show-flyer-proof-as-a-receipt.md).

## Done

Checked the No Frills chain caveat and verification date, the unsized Food Basics sticker with no calculation and the 2.64 to 3 L range priced by 2.64 L. No receipt borrows the preceding offer’s data.
