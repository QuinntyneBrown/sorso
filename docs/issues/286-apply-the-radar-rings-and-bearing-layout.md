# 286 — Apply the radar rings and bearing layout

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the supplied radar tokens and pin design. Show the winning and unpriced states without colour dependence.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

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

- Part of [025](025-restyle-the-store-radar-and-list.md). Check L2-019.1, L2-019.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [003](003-show-each-stores-true-lowest-price-on.md).

## Done

Verified ring radii, all eight bearing signs, double and dashed markers, pin targets of at least 24 CSS px at 360, 768 and 1280px, and pointer and keyboard access.
