# 206 — Check every store fact against the catalog

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify the contact, regular hours and date, aisle, cycle, holiday, route and source fields. Match both travel estimates and the two-decimal drive distance.

## Requirements

- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-021.1, L2-021.5, L2-023.1, L2-023.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Checked every address, phone link, regular and holiday hours, date, water aisle note, flyer cycle, source URL, drive and transit range, walk option, route and road distance against all eight fixture stores. Changing the check-date label failed these checks.
