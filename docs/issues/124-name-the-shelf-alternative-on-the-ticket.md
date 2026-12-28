# 124 — Name the shelf alternative on the ticket

**Status:** Completed · **Type:** Slice · **Journey:** J12 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

When a saved best buy has a qualifying shelf alternative, show its price, caveat, checked date and source without including it in the saving.

## Requirements

- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- Part of [033](033-complete-the-ticket-a-sum-per-kind.md). Check L2-026.1, L2-035.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The ticket used to show zero alternatives. At 360px the qualifying lower and equal observations now retain separate dates, original packs and links across unit changes. Neither changes the $2.70 saving, and removing the best buy drops the notes.
