# 282 — Show flyer proof as a receipt

**Status:** Completed · **Type:** Slice · **Journey:** J15 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Style the advertised pack, calculation, checked date, verification and source. Test a priced flyer and keyboard dismissal.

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

- Part of [024](024-restyle-the-proof-dialog.md). Check L2-029.1, L2-029.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md).

## Done

At 360px and 1280px the selected 500 mL display still leads to the advertised sticker and pack. Verified 12 L, $0.27 per litre, the checked date and exact source, no receipt overflow and Escape returning to Proof.
