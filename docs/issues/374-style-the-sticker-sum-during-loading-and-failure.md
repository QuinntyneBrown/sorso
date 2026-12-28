# 374 — Style the sticker sum during loading and failure

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the compact calculator in both states, including an invalid field, a result and a successful list retry.

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Part of [043](043-restyle-loading-failure-and-not-found-states.md). Check L2-043.4, L2-046.6.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [368](368-style-the-waiting-best-buy.md), [372](372-style-a-failed-price-load-and-retry.md).
