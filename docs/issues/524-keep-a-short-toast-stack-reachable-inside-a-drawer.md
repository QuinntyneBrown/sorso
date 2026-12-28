# 524 — Keep a short toast stack reachable inside a drawer

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep confirmations usable while the store drawer or sheet is open at short heights. The active dialog must own the only visible messages.

## Requirements

- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation
- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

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

- Exercise the active modal outlet with visible controls and a move back to the underlying page. Check L2-064.3 and L2-020.1.
