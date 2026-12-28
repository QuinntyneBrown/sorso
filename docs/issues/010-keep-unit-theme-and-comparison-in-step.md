# 010 — Keep unit, theme and comparison in step across tabs

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 1 day

## Goal

A choice made in one tab shows in the others without a reload.

## Requirements

- [L2-039](../specs/L2.md#l2-039-what-is-stored-on-the-device) — What is stored on the device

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

- Only `ShortlistStore` calls `DeviceStorage.watch`; add it to `UnitStore`, `ThemeStore` and `CompareStore` (L2-039.2). Test that only the four keys are stored (L2-039.1).
