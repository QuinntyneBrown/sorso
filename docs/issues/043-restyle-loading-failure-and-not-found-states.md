# 043 — Restyle loading, failure and not-found states

**Status:** Open · **Type:** Epic · **Journey:** J19 · **Effort:** 0.575 days

## Goal

Waiting and trouble look as designed, each page waits in its own shape and keeps one heading.

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation
- [L2-063](../specs/L2.md#l2-063-page-shell-and-navigation) — Page shell and navigation

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [368 — Style the waiting best buy](368-style-the-waiting-best-buy.md)
- [ ] [369 — Give comparison its own loading shape](369-give-comparison-its-own-loading-shape.md)
- [ ] [370 — Give the ticket its own loading shape](370-give-the-ticket-its-own-loading-shape.md)
- [ ] [371 — Give a deal its own loading shape](371-give-a-deal-its-own-loading-shape.md)
- [ ] [372 — Style a failed price load and retry](372-style-a-failed-price-load-and-retry.md)
- [ ] [373 — Keep one heading on failed secondary pages](373-keep-one-heading-on-failed-secondary-pages.md)
- [ ] [374 — Style the sticker sum during loading and failure](374-style-the-sticker-sum-during-loading-and-failure.md)
- [ ] [375 — Place a section error inside its own view](375-place-a-section-error-inside-its-own-view.md)
- [ ] [376 — Style an unknown path](376-style-an-unknown-path.md)
- [ ] [377 — Style an unknown deal](377-style-an-unknown-deal.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- `/compare`, `/lista` and `/deal` show the best-buy skeleton and a second `h1` while loading or failed (L2-047.3).
- Covers skeletons, load error, sticker sum, section error, page and offer not found.
- Depends on 008.
