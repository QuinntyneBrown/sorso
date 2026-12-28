# 452 — Report uncovered acceptance criteria

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Produce a deterministic list of missing and partial traces, grouped by requirement. Open a reserved slice for any uncovered behaviour without an existing issue.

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

- Part of [058](058-fail-the-build-on-an-untested-acceptance.md). Check L2-058.2.
- Depends on [451](451-validate-manual-verification-records.md).
