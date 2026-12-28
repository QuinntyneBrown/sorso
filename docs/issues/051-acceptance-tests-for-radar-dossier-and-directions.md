# 051 — Acceptance tests for radar, dossier and directions

**Status:** Open · **Type:** Slice · **Journey:** J09 · **Effort:** 2 days

## Goal

Markers, focus return, browser Back, unknown store, dossier facts and map links are proven.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier
- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content
- [L2-022](../specs/L2.md#l2-022-directions) — Directions
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Only criteria not already traced by earlier issues (L2-019 to L2-023).
- Depends on 045, 026.
