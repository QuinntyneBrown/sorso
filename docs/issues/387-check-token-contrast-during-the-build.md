# 387 — Check token contrast during the build

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Run the light and dark contrast pairs as a required check. Demonstrate that a low-contrast pair reports both token names.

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

- Part of [056](056-cover-the-state-matrix-in-both-themes.md). Check L2-048.2.
- Depends on [050](050-acceptance-tests-for-the-best-buy-and.md), [051](051-acceptance-tests-for-radar-dossier-and-directions.md), [052](052-acceptance-tests-for-comparison-list-and-deal.md), [053](053-acceptance-tests-for-storage-loading-offline-and.md), [042](042-verify-the-rest-of-ask-sorso.md), [046](046-support-forced-colours-short-windows-and-text.md), [047](047-prove-the-layout-from-320px-to-1440px.md).
