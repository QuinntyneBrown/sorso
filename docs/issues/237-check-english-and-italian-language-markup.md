# 237 — Check English and Italian language markup

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify en-CA on each document and Italian spans for the product names on navigation, headings, controls and messages.

## Requirements

- [L2-049](../specs/L2.md#l2-049-motion-and-language) — Motion and language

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

- Part of [046](046-support-forced-colours-short-windows-and-text.md). Check L2-049.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Checked en-CA across all routes and the language inherited by the Italian words in headings, navigation, controls, the save notice and the live sort message. A score sort exposed an unmarked phrase. The Italian name now has its own span.
