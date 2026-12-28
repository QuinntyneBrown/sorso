# 052 — Acceptance tests for comparison, list and deal card

**Status:** Completed · **Type:** Epic · **Journey:** J12 · **Effort:** 0.2 days

## Goal

Limits, restore, undo, lapsed and unlisted offers are proven.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection
- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content
- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)
- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [210 — Verify empty, single and complete comparison states](210-verify-empty-single-and-complete-comparison-states.md)
- [x] [211 — Check three comparison columns at phone width](211-check-three-comparison-columns-at-phone-width.md)
- [x] [212 — Verify ticket entry and the empty return link](212-verify-ticket-entry-and-the-empty-return-link.md)
- [x] [213 — Check a reopened deal card after sharing](213-check-a-reopened-deal-card-after-sharing.md)

## Notes

- Only criteria not already traced by earlier issues.
- Check the working views now and rerun after [045](045-remove-the-old-stylesheets.md). Check column alignment after [029](029-restyle-the-comparison-page.md).
