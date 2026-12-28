# 131 — Compare the offer from its deal card

**Status:** Open · **Type:** Slice · **Journey:** J13 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Add a card to the active comparison. Verify the selection survives navigation.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Part of [035](035-complete-sharing-shelf-price-list-compare-and.md). Check L2-027.1, L2-024.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
