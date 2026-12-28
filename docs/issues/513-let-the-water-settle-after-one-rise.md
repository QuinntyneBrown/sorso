# 513 — Let the water settle after one rise

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Give the price one short rise and a brief ripple on pointer movement. Avoid continuous motion and keep the water still when reduced motion is requested.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-049](../specs/L2.md#l2-049-motion-and-language) — Motion and language

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [011](011-restyle-the-best-buy.md).
- Use the local home mock and the shared design. Depends on [255](255-set-the-winner-price-at-the-waterline.md).

## Done

The crest now rises once in a document. A pointer crossing or tap creates a short local wave that decays to the exact resting line. Checked settling, switching to reduced motion during a ripple and ignoring later input with reduced motion on.
