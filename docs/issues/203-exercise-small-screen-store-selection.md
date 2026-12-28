# 203 — Exercise small-screen store selection

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At 360px enumerate all eight list equivalents. Open a pin and a list entry using pointer, Enter and Space.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier focus return

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-019.3, L2-019.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified eight list equivalents at 360px and opened both a pin and a matching list entry by pointer, Enter and Space. Each showed its own store, and closing returned to the radar. Restoring the radar hash previously moved focus away from the pin or list opener. Home now lets the closing dossier return focus. Disabling Space on the SVG button made the test fail.
