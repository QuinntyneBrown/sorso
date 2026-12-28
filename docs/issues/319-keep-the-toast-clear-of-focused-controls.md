# 319 — Keep the toast clear of focused controls

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the toast pattern on wide and narrow screens. Test with the tab bar, filter controls and on-screen actions in both themes.

## Requirements

- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [009](009-restyle-notices-and-toasts-and-finish-their.md). Check L2-064.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
