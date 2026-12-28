# 155 — Judge a typed deal with the calculator

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the calculator’s exact normalized price and verdict in chat. Verify the answer agrees in the chosen unit.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [041](041-judge-a-typed-deal-and-name-the.md). Check L2-061.15, L2-010.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [004](004-stop-ask-sorso-substituting-another-water-brand.md), [154](154-recognize-a-typed-pack-and-price.md).

## Done

A size-only follow-up completes the shopper’s own pack. $5.39 for 40 × 500 mL yields $0.27 per litre, $0.13 per bottle and $3.23 per case, with the calculator’s $0.06 (1.8%) saving.
