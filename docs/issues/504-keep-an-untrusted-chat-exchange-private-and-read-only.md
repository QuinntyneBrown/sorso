# 504 — Keep an untrusted chat exchange private and read only

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Give the model an invalid tool request containing markup. Check the visible fallback, stored list, location, requests, logs and device storage for changes or disclosure.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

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

- Check L2-061.13. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Verified that an invalid write request and a second malformed reply neither ran a write nor exposed the question through requests, navigation, device storage or logs. Basic mode rendered literal text and called only the price search. Recording a probe in session storage failed the check.
