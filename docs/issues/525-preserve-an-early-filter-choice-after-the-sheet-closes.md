# 525 — Preserve an early filter choice after the sheet closes

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

When a shopper has already focused a result control after the sheet closes, do not pull focus back to the opener on the next render. Keep normal restoration when no control has received focus.

## Requirements

- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability
- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)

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

- Exercise the interval between native close and Angular rendering. Check L2-018.1, L2-044.2 and L2-047.1. A fast filter removal exposed this during #524.

## Done

Reproduced the race by focusing the first filter between native close and render. The chip now uses the latest selection so a quick removal retains the final checkbox change. Enter removes it and the last removal reaches the results heading. Normal close still restores its opener.
