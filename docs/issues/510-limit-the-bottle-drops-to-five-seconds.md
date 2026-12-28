# 510 — Limit the bottle drops to five seconds

**Status:** Completed · **Type:** Slice · **Journey:** J20 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep the full price comparison and exact count even if the difference is too large to animate in five seconds.

## Requirements

- [L2-049](../specs/L2.md#l2-049-motion-and-language) — Motion and language
- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)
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

- Part of [046](046-support-forced-colours-short-windows-and-text.md). Check L2-049.2 and L2-062.5.
- The last bottle needs 700ms to land. At 13 extra bottles the original sequence needs 5.28 seconds.

## Done

Verified zero, four, twelve, thirteen and forty extra bottles. The first twelve can land by 4.94 seconds. Longer rows show the final count immediately. Kept the design, reduced-motion switch and ordinary count checks in sync.
