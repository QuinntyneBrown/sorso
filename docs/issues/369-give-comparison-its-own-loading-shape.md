# 369 — Give comparison its own loading shape

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

A held comparison shows its own empty columns and one heading. Check both themes without best-buy content.

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Part of [043](043-restyle-loading-failure-and-not-found-states.md). Check L2-043.1, L2-047.3.
- Depends on [008](008-move-the-app-shell-to-the-design.md).
