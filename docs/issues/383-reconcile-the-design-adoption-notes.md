# 383 — Reconcile the design adoption notes

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify there are no references to the retired sheets and check the mock and system inventories. Bring both README files and the detailed design up to date.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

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

- Part of [045](045-remove-the-old-stylesheets.md). Check L2-050.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [009](009-restyle-notices-and-toasts-and-finish-their.md), [011](011-restyle-the-best-buy.md), [013](013-add-one-dollar-buys.md), [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md), [019](019-add-the-filter-sentence.md), [023](023-restyle-the-score-dialog-and-say-the.md), [024](024-restyle-the-proof-dialog.md), [025](025-restyle-the-store-radar-and-list.md), [027](027-restyle-the-store-dossier.md), [028](028-turn-the-truth-calculator-into-a-sentence.md), [029](029-restyle-the-comparison-page.md), [032](032-restyle-la-mia-lista.md), [034](034-restyle-the-deal-card-and-copy-dialog.md), [036](036-restyle-the-buyers-guide.md), [038](038-restyle-ask-sorso.md), [043](043-restyle-loading-failure-and-not-found-states.md), [378](378-scan-app-and-reference-styles-for-utility-frameworks.md), [382](382-check-spacing-and-bem-against-the-reference-styles.md).
