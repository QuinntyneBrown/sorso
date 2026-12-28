# 201 — Check the eight labelled radar pins

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Match numbers to road order. Verify the winner and unpriced store use non-colour distinctions and all requests stay local.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-019.1, L2-019.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified all eight labels and numbers in road order, two rings for the best flyer, a dashed diamond for Costco, single circles for the others and the guard for local requests. Removing the best-flyer pin label failed the test.
