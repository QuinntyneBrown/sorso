# 290 — Style the dossier drawer and phone sheet

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Move to the new overlay styles and preserve accessible naming, focus containment, dismiss controls and the return target.

## Requirements

- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier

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

- Part of [027](027-restyle-the-store-dossier.md). Check L2-020.1, L2-020.2.
- Depends on [015](015-give-every-offer-row-all-its-facts.md), [023](023-restyle-the-score-dialog-and-say-the.md), [024](024-restyle-the-proof-dialog.md).

## Done

Checked the modal geometry, scroll region, close target and directions at 360, 767, 768 and 1280 px plus backdrop, Escape, close and Back with focus restoration.
