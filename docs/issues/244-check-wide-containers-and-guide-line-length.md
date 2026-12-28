# 244 — Check wide containers and guide line length

**Status:** Open · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Measure the content cap and text line lengths at 1200, 1280 and 1440 and confirm the guide also fits on a phone.

## Requirements

- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout
- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)
- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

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

- Part of [047](047-prove-the-layout-from-320px-to-1440px.md). Check L2-051.5, L2-028.5.
- Depends on [045](045-remove-the-old-stylesheets.md).
