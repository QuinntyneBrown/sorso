# 229 — Focus the destination after leaving a dossier

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Follow a deal card from a store. Focus the card heading and preserve the opener when merely closing the drawer.

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Part of [044](044-name-not-found-views-correctly-and-keep.md). Check L2-047.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The store dialog previously kept the route focus handler from reaching a deal. Verified that Escape restores the opener and following a deal link focuses the card heading. The history and missing-route checks remain in the suite.
