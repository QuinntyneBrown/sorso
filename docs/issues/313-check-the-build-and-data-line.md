# 313 — Check the build and data line

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Assert real edition, revision, schema and last check from the fixture on all routes, including errors when the catalog is unavailable.

## Requirements

- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-059.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [312](312-use-the-sorso-footer.md).

## Done

Verified the current Git revision and fixture metadata on every route, changed the test edition and schema, and returned a catalog error. No edition, schema or date is guessed on failure.
