# 067 — Sync the selected unit between tabs

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Switch to 24-pack in one tab. The other tab updates its selected unit and displayed best-buy price without reloading or writing back.

## Requirements

- [L2-039](../specs/L2.md#l2-039-what-is-stored-on-the-device) — What is stored on the device

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Part of [010](010-keep-unit-theme-and-comparison-in-step.md). Check L2-039.2.

## Done

The second tab kept the per-litre choice before the fix. The browser test now changes the unit from each tab and checks the updated best-buy price in the other.
