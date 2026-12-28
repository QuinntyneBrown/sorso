# 146 — Answer road-distance questions

**Status:** Open · **Type:** Slice · **Journey:** J17 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Give the catalog road distance and label the drive time an estimate. Preserve the named branch on a follow-up.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [039](039-answer-questions-about-stores-and-end-dates.md). Check L2-061.8.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md), [143](143-recognize-store-questions-in-both-chat-paths.md).
