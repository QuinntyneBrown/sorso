# 056 — Cover the state matrix in both themes

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 3 days

## Goal

Every state in groups A to G is asserted and scanned at 360px and 1280px, light and dark, with a 768px layout check.

## Requirements

- [L2-057](../specs/L2.md#l2-057-state-verification) — State verification

## Design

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

- L2-057.1 and L2-048.1. Includes a token contrast check (L2-048.2). Split by group if it exceeds 3 days.
- Depends on 050, 051, 052, 053, 042, 046, 047.
