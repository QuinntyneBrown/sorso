# 185 — Recover assistant queries after catalog retry

**Status:** Completed · **Type:** Slice · **Journey:** J18 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Hold and fail a catalog load. Verify clear tool states and correct results after retry.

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

- Part of [055](055-test-the-browser-assistant-tools.md). Check L2-060.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Paused the initial request, returned HTTP 503 and activated Retry. All three tools reported loading and error without changes. Both read operations recovered without a reload. Returning error during loading failed the check.

The full run caught a keyboard test matching the outgoing score explanation by store text. Require the incoming store dialog’s accessible name before pressing Escape. Keep the content and focus assertions. See #204.
