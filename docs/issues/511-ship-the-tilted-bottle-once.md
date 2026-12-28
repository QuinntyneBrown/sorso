# 511 — Ship the tilted bottle once

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the existing mock artwork as the one local source for the winner scene. Count its bytes once in the home budget and verify the built asset.

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens
- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance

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

- Part of [011](011-restyle-the-best-buy.md).
- Use the local home mock and the shared design. Prepare for [255](255-set-the-winner-price-at-the-waterline.md).

## Done

The static test first found no tilted bottle, then confirmed a single byte-for-byte match to the existing local artwork. The home budget counts it once even though both sides of the surface share the file.
