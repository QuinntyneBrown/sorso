# 281 — Present the reason an offer has no score

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the matching unscored state. Show the correct sentence for each reason, with no invented score or empty bars.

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

- Part of [023](023-restyle-the-score-dialog-and-say-the.md). Check L2-015.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Matched the unscored layout and verified the exact reason for each of the five cases. No number, meter, weight or component appears for shelf, unsized, upcoming, stale or expired offers.
