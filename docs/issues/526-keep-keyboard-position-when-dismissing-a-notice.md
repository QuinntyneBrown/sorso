# 526 — Keep keyboard position when dismissing a notice

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Dismiss a lasting notice with the keyboard and leave focus on the next available notice action or the header’s first link.

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation
- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Verify consecutive dismissals with no focus loss. Do not move focus on an automatic recovery when it is already elsewhere. Check L2-047.1.
