# 236 — Check continuous motion and flash limits

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Inspect each running decoration with normal motion. Any motion over five seconds needs a keyboard pause and a manual flash review.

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

- Part of [046](046-support-forced-colours-short-windows-and-text.md). Check L2-049.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Reviewed the rendered loading states at 0 and 700ms and all four authored keyframes. The pulse fades once per 1.4 seconds for 4.2 seconds. The dial turns once per 900ms for 4.5 seconds. Entry and fill each run once. Bottle drops stop within five seconds (#510). No rapid light or colour alternation was present. Six pulse cycles tripped the duration test.
