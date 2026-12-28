# 122 — Print the two savings on separate ticket stubs

**Status:** Completed · **Type:** Slice · **Journey:** J12 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Name each qualifying kind and amount. Show no difference for one of each, shelf, unsized, expired or stale lines.

## Requirements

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

- Part of [033](033-complete-the-ticket-a-sum-per-kind.md). Check L2-026.8.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [121](121-compute-a-ticket-saving-separately-for-each-kind.md).

## Done

Initially the ticket combined unrelated drinks and omitted ties. The three phone and browser cases now separate both amounts, avoid a stub for one of each kind and show zero with both flags on equal cans. Verified the two-kind preview and all design checks.
