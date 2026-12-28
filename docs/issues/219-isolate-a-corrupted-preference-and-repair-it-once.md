# 219 — Isolate a corrupted preference and repair it once

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Reload bad JSON, unknown versions, wrong types and invalid values. Only the affected setting resets and its warning disappears on the next load.

## Requirements

- [L2-041](../specs/L2.md#l2-041-corrupted-or-outdated-stored-state) — Corrupted or outdated stored state

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-041.1, L2-041.2, L2-041.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
