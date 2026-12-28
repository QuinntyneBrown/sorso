# 165 — Check composer and new chat keyboard actions

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Test blank input, Enter, Shift+Enter and restoring focus after clearing a conversation.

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

- Part of [042](042-verify-the-rest-of-ask-sorso.md). Check L2-061.11.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified whitespace submission is blocked, Shift+Enter adds a line and Enter sends once. New chat clears history and draft, restores examples and returns keyboard focus. Removing the log reset broke the test.
