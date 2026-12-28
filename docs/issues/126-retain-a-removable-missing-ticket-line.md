# 126 — Retain a removable missing ticket line

**Status:** Completed · **Type:** Slice · **Journey:** J12 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Remove a saved offer from the served fixture. Keep its place as “No longer listed” until removed.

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

- Part of [033](033-complete-the-ticket-a-sum-per-kind.md). Check L2-026.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The browser caught a missing label when the fixture lost its middle offer. The saved id survives reload with no invented amount. Removal persists and keeps its neighbours in order.
