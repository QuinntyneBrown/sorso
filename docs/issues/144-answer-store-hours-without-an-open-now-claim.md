# 144 — Answer store hours without an open-now claim

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Quote the store hours and holiday note with its source. For missing hours say they are unpublished.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- Part of [039](039-answer-questions-about-stores-and-end-dates.md). Check L2-061.8, L2-035.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md), [143](143-recognize-store-questions-in-both-chat-paths.md).

## Done

Asked if Metro is open now and verified its schedule, holiday note, dated store listing and linked dossier. Cleared the published hours and checked that no times or live status were substituted.
