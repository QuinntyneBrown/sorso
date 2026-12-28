# 522 — Keep an early radar action focused

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

A shopper who focuses a radar control while rows load must keep focus after the last batch. Keep normal entry heading focus when the shopper has not interacted.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)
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

- Check L2-047.1 and L2-047.6 with a delayed leaderboard and a direct radar link. The timing race surfaced during #303.

## Done

Held back the leaderboard bundle, focused the reading key and released the response. The selection survived rendering and Enter opened the guide. Normal entry still focused the radar heading.
