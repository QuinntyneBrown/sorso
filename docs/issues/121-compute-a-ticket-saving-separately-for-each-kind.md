# 121 — Compute a ticket saving separately for each kind

**Status:** Completed · **Type:** Slice · **Journey:** J12 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Group current ranked lines by still or sparkling. Find the exact difference over 12 litres between the most and least expensive in each group with at least two prices.

## Requirements

- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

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

- Part of [033](033-complete-the-ticket-a-sum-per-kind.md). Check L2-026.8.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Proved that a single price of each kind gives no range, the two pairs give $2.70 and $2.10, equal cans give zero and both low lines survive. The cents for the unequal cans remain fractional until display.
