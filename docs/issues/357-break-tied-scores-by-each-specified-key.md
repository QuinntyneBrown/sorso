# 357 — Break tied scores by each specified key

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Compare equal totals using exact price, shorter drive, later check and then id. Swap inputs and repeat the sort.

## Requirements

- [L2-015](../specs/L2.md#l2-015-score-explanation-and-tie-breaks) — Score explanation and tie-breaks

## Design

- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-015.1, L2-015.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Forced equal totals for two fixture cans. The lower exact price won despite equal displayed cents, then shorter distance, later verification and finally id decided ties. Reversing only the exact price comparison failed the test.
