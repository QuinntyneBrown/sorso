# 180 — Exercise discovery of the three water tools

**Status:** Completed · **Type:** Slice · **Journey:** J18 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use a stub browser assistant to record registrations and assert exact names. Normal shopping survives absent and rejected registration.

## Requirements

- [L2-060](../specs/L2.md#l2-060-tools-for-browser-assistants-webmcp) — Tools for browser assistants (WebMCP)

## Design

- [Tools for browser assistants (WebMCP)](../detailed-designs/discovery/webmcp/README.md)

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

- Part of [055](055-test-the-browser-assistant-tools.md). Check L2-060.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Recorded exactly three Angular tools and their read-only flags. Missing support and rejection of the comparison tool left normal prices usable. Renaming the save tool triggered the check.
