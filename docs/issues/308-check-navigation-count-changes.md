# 308 — Check navigation count changes

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Compare, save then remove an offer. Check visible counts and accessible link names on each side of 768px.

## Requirements

- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation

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

- Part of [008](008-move-the-app-shell-to-the-design.md). Check L2-063.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [306](306-mark-the-active-header-link.md), [307](307-place-the-five-destinations-in-the-phone-bar.md).
