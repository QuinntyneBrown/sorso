# 403 — Scan a rejected calculator input in both themes

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Group D. Verify field feedback, recovery and absence of a stale result at 360px and 1280px in light and dark. Require a clean axe scan and no horizontal scroll. Check the 768px layout.

## Requirements

- [L2-057](../specs/L2.md#l2-057-state-verification) — State verification
- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility

## Design

- [State verification and traceability](../detailed-designs/delivery/verification/README.md)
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

- Part of [056](056-cover-the-state-matrix-in-both-themes.md). Check L2-057.1, L2-048.1.
- Depends on [050](050-acceptance-tests-for-the-best-buy-and.md), [051](051-acceptance-tests-for-radar-dossier-and-directions.md), [052](052-acceptance-tests-for-comparison-list-and-deal.md), [053](053-acceptance-tests-for-storage-loading-offline-and.md), [042](042-verify-the-rest-of-ask-sorso.md), [046](046-support-forced-colours-short-windows-and-text.md), [047](047-prove-the-layout-from-320px-to-1440px.md).
