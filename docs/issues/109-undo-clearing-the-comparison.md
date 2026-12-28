# 109 — Undo clearing the comparison

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

On clear, focus an available action in the empty state. Undo restores the entire previous selection in order.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Part of [030](030-add-undo-and-complete-comparison-suggestions.md). Check L2-024.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [108](108-undo-removal-of-one-comparison-column.md).

## Done

The empty state initially lacked an Undo message. The test now clears the selection, focuses the leaderboard link, restores all three columns in order and focuses the first. Both the Compare screen and the cleared mock show this state.
