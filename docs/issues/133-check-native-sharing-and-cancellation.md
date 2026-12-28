# 133 — Check native sharing and cancellation

**Status:** Open · **Type:** Slice · **Journey:** J13 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Capture the exact outgoing fields with a browser stub. Verify cancellation is quiet and never triggers the fallback.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [035](035-complete-sharing-shelf-price-list-compare-and.md). Check L2-027.1, L2-027.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
