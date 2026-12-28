# 065 — Check the content security policy in the built page

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

A release fails its browser checks if the page allows scripts or connections from outside the site, or loses a required restriction.

## Requirements

- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)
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

- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md). Its guard watches for violations during a journey. This check reads the policy itself (L2-056.3).
- Compare the directives in the served page with the allowed sources, including the exceptions for images and inline styles. Changing one source must fail the check.

## Done

The check failed when a second origin appeared in `connect-src` in a local build. It passed again after the original file was restored. The running guard still checks for violations.
