# 280 — Style the score breakdown and bars

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the score mock to the total, weights, three values and explanations. Check long captions and the close action at phone width.

## Requirements

- [L2-015](../specs/L2.md#l2-015-score-explanation-and-tie-breaks) — Score explanation and tie-breaks

## Design

- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [023](023-restyle-the-score-dialog-and-say-the.md). Check L2-015.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified readable notes and close focus at 360px and 1280px. Meter widths match the three numeric components without rounding the displayed proximity to a whole number. Filter sheet and dialog regressions pass.
