# 066 — Reject shelf prices without a readable caveat

**Status:** Completed · **Type:** Slice · **Journey:** J21 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

A chain price cannot appear as a store offer if its warning is missing or blank. Other valid offers remain available.

## Requirements

- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records

## Design

- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- L2-031.3 and L2-045.1. Remove the caveat from a shelf record in a copy of the fixture. Include whitespace and the wrong type.
- Check rejection at build time and in the browser. Keep valid shelf prices visible and unranked. [006](006-test-the-catalog-tools-and-the-browser.md) covers the general validation suite.

## Done

Five invalid caveats reached the browser before the fix. Whitespace also passed the build check. Both now reject those records, and the unmodified fixture keeps all 16 offers.
