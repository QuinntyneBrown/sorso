# 002 — Pin browser tests to a fixture catalog and guard every journey

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 2 days

## Goal

Browser tests give the same result after a price refresh and fail on a console message, an off-site request or a policy violation.

## Requirements

- [L2-057](../specs/L2.md#l2-057-state-verification) — State verification
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics
- [L2-055](../specs/L2.md#l2-055-privacy-and-third-parties) — Privacy and third parties
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security
- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build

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

- Keep a fixed copy of the 2026-12-27 catalog and serve it with the `--catalog` option of `tools/build/serve.ts` (L2 "Fixture catalog").
- Move the three role queries in `journeys.spec.ts` into `frontend/e2e/pages/` (L2-057.2).
- Shared fixture: console errors and warnings (L2-059.2), non-GET or cross-origin requests and cookies (L2-036.2-3, L2-055.1, L2-055.3), CSP violations (L2-056.3).
- Add `// Traces to:` comments to the tests that exist (L2-058.2); the gate comes last.
