# 107 — Refuse a fourth comparison in plain language

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the specified three-offer message. Verify the three saved IDs and their order do not change.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: wording only in the existing refusal notice
- [x] 4. HTML mocks match the design (UI) — N/A: wording only in the existing refusal notice
- [x] 5. Design system updated (UI) — N/A: wording only in the existing refusal notice
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [030](030-add-undo-and-complete-comparison-suggestions.md). Check L2-024.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The browser initially received the old refusal. The required message now appears once, the fourth control stays unpressed, and all three ids survive direct navigation in the chosen order.
