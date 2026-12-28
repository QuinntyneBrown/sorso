# 233 — Check the target size of primary actions

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At phone width verify 44px primary actions and the 24px minimum for pointer controls, including the dialog close button.

## Requirements

- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Part of [046](046-support-forced-colours-short-windows-and-text.md). Check L2-048.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
