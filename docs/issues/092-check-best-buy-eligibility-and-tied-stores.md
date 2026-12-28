# 092 — Check best buy eligibility and tied stores

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Reorder the fixture, exclude ineligible offers and exercise a tied winner. Keep the selected store stable and name the other one.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [012](012-complete-the-best-buy-shelf-price-actions.md). Check L2-001.1, L2-001.2, L2-001.3, L2-001.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Removing the stable tie order failed the reversed input check. Changing the tied-store label failed the browser check. The restored code chooses Food Basics in both orders and names Metro only for a tied flyer.
