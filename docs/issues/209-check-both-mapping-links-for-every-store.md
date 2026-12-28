# 209 — Check both mapping links for every store

**Status:** Open · **Type:** Slice · **Journey:** J10 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Decode origin and destination for each provider. Verify a safe new tab, provider and store names, and no location request.

## Requirements

- [L2-022](../specs/L2.md#l2-022-directions) — Directions

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-022.1, L2-022.2, L2-022.3, L2-022.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
