# 058 — Fail the build on an untested acceptance criterion

**Status:** Open · **Type:** Epic · **Journey:** J22 · **Effort:** 0.5 days

## Goal

Every L2 criterion has a traced test or a recorded manual reason, checked by `npm test`.

## Requirements

- [L2-058](../specs/L2.md#l2-058-code-structure-and-traceability) — Code structure and traceability

## Design

- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [447 — Check one folder and external files per component](447-check-one-folder-and-external-files-per-component.md)
- [x] [448 — Check standalone components and signal state](448-check-standalone-components-and-signal-state.md)
- [x] [449 — Enumerate the acceptance criteria](449-enumerate-the-acceptance-criteria.md)
- [ ] [450 — Read criterion traces from executable tests](450-read-criterion-traces-from-executable-tests.md)
- [ ] [451 — Validate manual verification records](451-validate-manual-verification-records.md)
- [ ] [452 — Report uncovered acceptance criteria](452-report-uncovered-acceptance-criteria.md)
- [ ] [453 — Fail npm test on an untested criterion](453-fail-npm-test-on-an-untested-criterion.md)
- [ ] [454 — Run the entire suite in a clean clone](454-run-the-entire-suite-in-a-clean-clone.md)

## Notes

- Add `check-traces.ts` (L2-058.2) and check component structure (L2-058.1) and a clean-clone `npm test` (L2-058.3).
- Final coverage and clean-clone checks depend on 056, 057, 054, 055, 005, 006 and 049. Build and test the checker itself independently.
