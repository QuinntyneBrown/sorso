# 044 — Name not-found views correctly and keep focus after the dossier

**Status:** Completed · **Type:** Epic · **Journey:** J20 · **Effort:** 0.15 days

## Goal

The document title and focus match the view a shopper lands on.

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [227 — Name a missing store in the document title](227-name-a-missing-store-in-the-document-title.md)
- [x] [228 — Name a missing offer in the document title](228-name-a-missing-offer-in-the-document-title.md)
- [x] [229 — Focus the destination after leaving a dossier](229-focus-the-destination-after-leaving-a-dossier.md)

## Notes

- An unknown store keeps the title "Best Buy of the Week"; an unknown offer keeps "Deal card" (L2-047.6).
- `route-focus.ts` skips every move away from `/store/...`; check that "Deal card" from the dossier focuses the new heading.
- Check the current error routes and preserve the titles through [043](043-restyle-loading-failure-and-not-found-states.md).
