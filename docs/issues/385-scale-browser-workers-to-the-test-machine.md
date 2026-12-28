# 385 — Scale browser workers to the test machine

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Run every production browser check with enough workers for a fast local push. Keep capacity for Chromium, the web server and concurrent work.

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

- Check L2-058.3. Compare the same suite on four and eight workers. Keep the fixture, assertions, timeouts and failure reporting unchanged.

## Done

On a machine reporting 18 available CPUs, the configuration initially returned four workers. The same 148 production browser tests took 18.5 seconds with four workers and 12.2 seconds with eight. The default now selects eight on this machine and scales down on smaller machines. No assertions, timeouts or test commands changed.
