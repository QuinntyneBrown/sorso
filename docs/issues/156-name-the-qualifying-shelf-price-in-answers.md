# 156 — Name the qualifying shelf price in answers

**Status:** Open · **Type:** Slice · **Journey:** J17 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

When the winner appears, give the lower or equal shelf offer with its confirmation warning and source. Keep the flyer’s branch, distance and dates.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- Part of [041](041-judge-a-typed-deal-and-name-the.md). Check L2-061.3, L2-035.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md).
