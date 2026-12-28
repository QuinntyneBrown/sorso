# 505 — Keep missing store facts out of contact links

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check a store without phone or hours. Show that each is unavailable and omit every broken contact action. Keep the rest of the store usable.

## Requirements

- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content
- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Store radar and dossier](../detailed-designs/stores/radar-dossier/README.md)
- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI) — N/A: the existing paragraph and chat reply styles cover the missing facts
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Check L2-035.1. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Reproduced a missing phone crash on a direct dossier link. Kept all three offers and the available store facts, removed the broken call link and verified the same fallback in chat. Added missing-contact states in the shared design and static mocks. The catalog source schema still requires a phone.
