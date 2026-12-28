# 204 — Check dossier focus containment and dismissal

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify the modal name, keyboard loop and locked page. Restore focus on Escape, close button and backdrop dismissal.

## Requirements

- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-020.1, L2-020.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Checked named modals at 360px and 1280px, heading focus, both Tab boundaries, page scroll lock and release, and restoration to the opener after Escape, Close or backdrop. Breaking the reverse Tab loop failed this check.
