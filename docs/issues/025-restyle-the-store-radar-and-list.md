# 025 — Restyle the store radar and list

**Status:** Completed · **Type:** Epic · **Journey:** J08 · **Effort:** 0.375 days

## Goal

The radar and store list take the new look, with a source link for each store.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [285 — Add a source to each priced store](285-add-a-source-to-each-priced-store.md)
- [x] [286 — Apply the radar rings and bearing layout](286-apply-the-radar-rings-and-bearing-layout.md)
- [x] [287 — Style pin selection and focus](287-style-pin-selection-and-focus.md)
- [x] [288 — Apply the nearby store row design](288-apply-the-nearby-store-row-design.md)
- [x] [289 — Explain radar rings and road distances](289-explain-radar-rings-and-road-distances.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/radar/`. The per-store "Source" link in the mocks is missing from the app.
- Use the checked store amounts from [003](003-show-each-stores-true-lowest-price-on.md). Carry the actions through the token work in [008](008-move-the-app-shell-to-the-design.md).
