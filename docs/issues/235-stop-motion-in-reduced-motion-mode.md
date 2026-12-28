# 235 — Stop motion in reduced-motion mode

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Open the drawer, filter sheet and water comparison. Assert final numbers with no moving transitions or smooth scroll.

## Requirements

- [L2-049](../specs/L2.md#l2-049-motion-and-language) — Motion and language

## Design

- [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [046](046-support-forced-colours-short-windows-and-text.md). Check L2-049.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified the final 7.3 bottles on arrival, an instant header, no moving effects in the filter sheet or store drawer and automatic scroll behaviour at 360px and 1280px.
