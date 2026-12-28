# 055 — Test the browser assistant tools

**Status:** Completed · **Type:** Epic · **Journey:** J18 · **Effort:** 0.5 days

## Goal

Discovery, search, compare and approved save are proven with a stub assistant interface.

## Requirements

- [L2-060](../specs/L2.md#l2-060-tools-for-browser-assistants-webmcp) — Tools for browser assistants (WebMCP)

## Design

- [Tools for browser assistants](../detailed-designs/discovery/webmcp/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [180 — Exercise discovery of the three water tools](180-exercise-discovery-of-the-three-water-tools.md)
- [x] [181 — Verify assistant search filters and ordering](181-verify-assistant-search-filters-and-ordering.md)
- [x] [182 — Verify the evidence on assistant results](182-verify-the-evidence-on-assistant-results.md)
- [x] [183 — Check assistant comparisons including ties](183-check-assistant-comparisons-including-ties.md)
- [x] [184 — Reject malformed assistant arguments](184-reject-malformed-assistant-arguments.md)
- [x] [185 — Recover assistant queries after catalog retry](185-recover-assistant-queries-after-catalog-retry.md)
- [x] [186 — Require explicit approval for an assistant save](186-require-explicit-approval-for-an-assistant-save.md)
- [x] [187 — Recheck expiry while approval is pending](187-recheck-expiry-while-approval-is-pending.md)
- [x] [188 — Refuse duplicate and over-limit assistant saves](188-refuse-duplicate-and-over-limit-assistant-saves.md)

## Notes

- Browser tests in `frontend/e2e/browser-tools.spec.ts` exercise the Angular registrations through a local browser stub. They include a real confirmation dialog and controlled changes during approval (L2-060).
- Depends on 002.
