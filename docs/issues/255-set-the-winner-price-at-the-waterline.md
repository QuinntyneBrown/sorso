# 255 — Set the winner price at the waterline

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the home mock’s type, price, unit and surface colours. Keep all three unit states and the winning product bound to the current offer.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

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

- Part of [011](011-restyle-the-best-buy.md). Check L2-002.1, L2-002.2, L2-050.2.
- Depends on [008](008-move-the-app-shell-to-the-design.md).
