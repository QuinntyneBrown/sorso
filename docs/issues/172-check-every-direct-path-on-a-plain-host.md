# 172 — Check every direct path on a plain host

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Request the main pages, every store and every deal using the fixture IDs with no fallback rewrites. Verify rendered identities.

## Requirements

- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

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

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-037.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified 29 fresh page loads, including all eight fixture stores and 16 deals, against physical index files. The live output is checked independently against its own catalog. A missing live page and a simulated fixture 404 failed their respective checks.
