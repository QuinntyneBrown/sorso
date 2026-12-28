# 210 — Verify empty, single and complete comparison states

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the empty prompt, one-more message and side-by-side columns after selecting two and three different offers.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Part of [052](052-acceptance-tests-for-comparison-list-and-deal.md). Check L2-024.1, L2-024.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified the empty prompt, return link, one-more instruction and the ordered two- and three-offer states by keyboard. The test caught the removed single-column prompt before restoration.
