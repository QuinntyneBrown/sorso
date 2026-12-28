# 055 — Test the browser assistant tools

**Status:** Open · **Type:** Slice · **Journey:** J18 · **Effort:** 1.5 days

## Goal

Discovery, search, compare and approved save are proven with a stub assistant interface.

## Requirements

- [L2-060](../specs/L2.md#l2-060-tools-for-browser-assistants-webmcp) — Tools for browser assistants (WebMCP)

## Design

- [Tools for browser assistants](../detailed-designs/discovery/webmcp/README.md)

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

- No test exists. Cover malformed arguments, approval, cancellation, expiry during approval, duplicate and full list (L2-060).
- Depends on 002.
