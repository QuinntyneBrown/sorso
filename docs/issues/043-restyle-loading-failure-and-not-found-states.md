# 043 — Restyle loading, failure and not-found states

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 3 days

## Goal

Waiting and trouble look as designed, each page waits in its own shape and keeps one heading.

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation
- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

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

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- `/compare`, `/lista` and `/deal` show the best-buy skeleton and a second `h1` while loading or failed (L2-047.3).
- Covers skeletons, load error, sticker sum, section error, page and offer not found.
- Depends on 008.
