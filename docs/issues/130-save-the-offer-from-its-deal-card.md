# 130 — Save the offer from its deal card

**Status:** Completed · **Type:** Slice · **Journey:** J13 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Expose Add to list and the saved state on the current card. Verify one saved line.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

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

- Part of [035](035-complete-sharing-shelf-price-list-compare-and.md). Check L2-027.8, L2-026.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The saved action was missing. Verified the accessible product and store name, the announcement, the saved state across reload and one Metro line after a second activation. Reused the button already shown in the design.
