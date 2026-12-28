# 292 — Lay out dossier access and travel facts

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Show the aisle note and source, cycle, walking note, drive and transit estimates with the missing-data wording where needed.

## Requirements

- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content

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

- Part of [027](027-restyle-the-store-dossier.md). Check L2-021.1, L2-021.4.
- Depends on [015](015-give-every-offer-row-all-its-facts.md), [023](023-restyle-the-score-dialog-and-say-the.md), [024](024-restyle-the-proof-dialog.md).

## Done

Compared travel ranges, walk alternative, aisle tips, source links and cycles against the catalog across all eight stores. Checked grouping and overflow at 360 and 1280 px.
