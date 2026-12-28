# 069 — Sync comparison selections between tabs

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Adding or removing an offer in one tab changes the selection and count in a second tab, without replaying the first tab’s toast.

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

Adding a comparison left the other tab unselected before this change. Both tabs now reflect adds and removals, with the right count and no repeated or stale confirmation.
