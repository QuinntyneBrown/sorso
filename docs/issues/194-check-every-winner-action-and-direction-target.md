# 194 — Check every winner action and direction target

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify the complete action set including score and proof, and an encoded Google Maps route to the published address in a safe new tab.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [050](050-acceptance-tests-for-the-best-buy-and.md). Check L2-002.4, L2-002.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Changing the route endpoint broke the URL check. Restored the link and tested keyboard activation with the map request intercepted locally. A separate tab received the origin and full store address. All six actions were available for the selected flyer.
