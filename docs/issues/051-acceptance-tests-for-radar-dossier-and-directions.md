# 051 — Acceptance tests for radar, dossier and directions

**Status:** Completed · **Type:** Epic · **Journey:** J09 · **Effort:** 0.5 days

## Goal

Markers, focus return, browser Back, unknown store, dossier facts and map links are proven.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier
- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content
- [L2-022](../specs/L2.md#l2-022-directions) — Directions
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [201 — Check the eight labelled radar pins](201-check-the-eight-labelled-radar-pins.md)
- [x] [202 — Check radar bearing and ring labels](202-check-radar-bearing-and-ring-labels.md)
- [x] [203 — Exercise small-screen store selection](203-exercise-small-screen-store-selection.md)
- [x] [204 — Check dossier focus containment and dismissal](204-check-dossier-focus-containment-and-dismissal.md)
- [x] [205 — Verify direct store paths and Back](205-verify-direct-store-paths-and-back.md)
- [x] [206 — Check every store fact against the catalog](206-check-every-store-fact-against-the-catalog.md)
- [x] [207 — Separate current and dated dossier offers](207-separate-current-and-dated-dossier-offers.md)
- [x] [208 — Verify unavailable store facts without a guess](208-verify-unavailable-store-facts-without-a-guess.md)
- [x] [209 — Check both mapping links for every store](209-check-both-mapping-links-for-every-store.md)

## Notes

- Only criteria not already traced by earlier issues (L2-019 to L2-023).
- Exercise the current views, then recheck after [045](045-remove-the-old-stylesheets.md). The final short-list interaction follows [026](026-show-a-short-store-list-on-phones.md).
