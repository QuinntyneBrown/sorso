# 207 — Separate current and dated dossier offers

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check all store prices, dates and sources, then move the clock into a future or expired group and verify its heading.

## Requirements

- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-021.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified all 16 offers under their own stores with sticker amount, pack, status, check date and exact source. Moved the clock across the start and expiry of the Eska flyer in an open dossier and checked membership of each group. Removing the expired heading failed this check.
