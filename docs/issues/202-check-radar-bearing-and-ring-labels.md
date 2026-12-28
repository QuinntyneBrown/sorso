# 202 — Check radar bearing and ring labels

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check north and east against the projected placement of fixture coordinates. Distinguish straight-line rings from road values in the copy.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-019.2, L2-023.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Compared all eight map positions with the fixture coordinates, including both sides of the origin and the two adjusted positions. Verified north, the two straight-line rings and the road-distance wording. Inverting the vertical axis failed the check.
