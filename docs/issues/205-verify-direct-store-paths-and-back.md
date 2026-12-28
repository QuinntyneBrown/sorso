# 205 — Verify direct store paths and Back

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Open the fixture No Frills address over prices. Test browser Back from a chosen store and the return link on an unknown store.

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-020.3, L2-020.4, L2-020.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Loaded No Frills over the price page, verified its heading, then closed to prices. Back from a store on the expanded leaderboard restored all nine rows and its opener. An unknown store returned 404 and recovered to the focused radar. Removing the all-stores wording failed this check.
