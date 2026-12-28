# 450 — Read criterion traces from executable tests

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Map the trace comments to individual tests, retaining partial coverage separately. Reject a reference to a missing criterion.

## Requirements

- [L2-058](../specs/L2.md#l2-058-code-structure-and-traceability) — Code structure and traceability

## Design

- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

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

- Part of [058](058-fail-the-build-on-an-untested-acceptance.md). Check L2-058.2.
- Depends on [449](449-enumerate-the-acceptance-criteria.md).

## Done

Parsed the executable tests in the app, browser and both tool suites. Verified partial annotations, loops, case tables, skipped tests, unrelated comments and diagnostics for a nonexistent criterion.
