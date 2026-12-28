# 201 — Check the eight labelled radar pins

**Status:** Open · **Type:** Slice · **Journey:** J09 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Match numbers to road order. Verify the winner and unpriced store use non-colour distinctions and all requests stay local.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-019.1, L2-019.7.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
