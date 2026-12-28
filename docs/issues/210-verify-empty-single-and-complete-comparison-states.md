# 210 — Verify empty, single and complete comparison states

**Status:** Open · **Type:** Slice · **Journey:** J11 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the empty prompt, one-more message and side-by-side columns after selecting two and three different offers.

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparison-selection) — Comparison selection

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Part of [052](052-acceptance-tests-for-comparison-list-and-deal.md). Check L2-024.1, L2-024.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
