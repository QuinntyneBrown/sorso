# 041 — Judge a typed deal and name the lower shelf price

**Status:** Open · **Type:** Slice · **Journey:** J17 · **Effort:** 2 days

## Goal

A shopper can ask whether a price is good, why a shelf price is not ranked, and always hears of a lower shelf price.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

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

- Typed price and pack go to `calculate` and are compared with the best buy (`judged.html`).
- Name `cheaperShelf` whenever the best buy is presented (L2-061.3, L2-035.5).
- "Why isn't No Frills first?" gets an explanation (`shelf-price.html`).
- Depends on 004, 038.
