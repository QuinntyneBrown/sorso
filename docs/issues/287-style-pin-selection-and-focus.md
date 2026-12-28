# 287 — Style pin selection and focus

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Make pointer, touch and keyboard pin selections visible and retain their equivalent list actions at small widths.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [025](025-restyle-the-store-radar-and-list.md). Check L2-019.3, L2-019.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [003](003-show-each-stores-true-lowest-price-on.md), [286](286-apply-the-radar-rings-and-bearing-layout.md).

## Done

Hover, Tab, keyboard focus and touch match the white outline to the underlined store. Tapping either of the two controls at 360px opens FreshCo and restores focus to the activated control.
