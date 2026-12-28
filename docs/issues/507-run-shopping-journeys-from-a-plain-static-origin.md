# 507 — Run shopping journeys from a plain static origin

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify the served production files support navigation and local decisions with no other service. Check that every browser suite uses the same static server and request guard.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build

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

- Check L2-036.2. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Verified that every browser spec uses the guard and the static Playwright server. The negative fixture imports the unguarded test directly. Altering the guard check to accept that import failed the check. The full suite ran against the production files and local fixture.
