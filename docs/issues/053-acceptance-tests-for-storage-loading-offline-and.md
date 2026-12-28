# 053 — Acceptance tests for storage, loading, offline and unit

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 2 days

## Goal

Blocked or corrupted storage, slow or failed loads, offline use and the unit control are proven.

## Requirements

- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher
- [L2-040](../specs/L2.md#l2-040-storage-unavailable-or-full) — Storage unavailable or full
- [L2-041](../specs/L2.md#l2-041-corrupted-or-outdated-stored-state) — Corrupted or outdated stored state
- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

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

- Use routed catalog responses and a blocked `localStorage`. Only criteria not already traced.
- Depends on 045.
