# 058 — Fail the build on an untested acceptance criterion

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 1.5 days

## Goal

Every L2 criterion has a traced test or a recorded manual reason, checked by `npm test`.

## Requirements

- [L2-058](../specs/L2.md#l2-058-code-structure-and-traceability) — Code structure and traceability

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

- Add `check-traces.ts` (L2-058.2) and check component structure (L2-058.1) and a clean-clone `npm test` (L2-058.3).
- Depends on 056, 057, 054, 055, 005, 006, 049.
