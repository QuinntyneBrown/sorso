# 492 — Exclude privileged routes and server forms

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the production routes and controls for sign-in, server form submissions, uploads and administrative surfaces. Prove each rejection on a local test fixture.

## Requirements

- [L2-054](../specs/L2.md#l2-054-no-accounts-secrets-or-privileged-surface) — No accounts, secrets or privileged surface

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

- Part of [007](007-audit-production-dependencies-in-npm-test.md). Check L2-054.1.

## Done

Checked the registered Angular routes and scanned all main views, store dossiers and cards. The three forms stay local. Isolated sign-in, password, file input, administration, submit target and uncancelled form examples triggered their checks. Adding an admin path and a server form target each failed acceptance.
