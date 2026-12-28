# 154 — Recognize a typed pack and price

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Read the stated price, count and size into the calculator inputs. Ask for missing details rather than deriving a pack.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts
- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [041](041-judge-a-typed-deal-and-name-the.md). Check L2-061.15, L2-035.2, L2-010.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md).

## Done

Thirteen typed-deal tests cover calculator parity in mL and L, missing values, decimal commas, zero counts, conflicting prices and separate budget or case questions.
