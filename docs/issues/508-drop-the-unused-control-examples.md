# 508 — Drop the unused control examples

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Remove the legacy controls that have no template or dynamic class in the running app. Keep the manual copy field and return below the existing initial bundle warning.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens
- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [045](045-remove-the-old-stylesheets.md). Check L2-050.2, L2-052.3.
- The active sheets stay until the remaining views adopt the new design.

## Done

Checked the class bindings and kept the manual copy textarea. A deliberately oversized stylesheet failed the new browser request check. Both widths now pass, and the initial bundle is below the existing warning without adjusting any limit.
