# 316 — Clear routine confirmations after five seconds

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Advance the clock on an ordinary success. Verify it stays just before five seconds and leaves at the deadline.

## Requirements

- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations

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

- Part of [009](009-restyle-notices-and-toasts-and-finish-their.md). Check L2-064.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Paused the clock before saving. Checked the status at 4,999 ms, expiry at 5,000 ms and focus on the save button.
