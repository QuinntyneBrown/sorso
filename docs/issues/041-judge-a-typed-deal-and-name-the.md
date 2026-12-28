# 041 — Judge a typed deal and name the lower shelf price

**Status:** Completed · **Type:** Epic · **Journey:** J17 · **Effort:** 0.25 days

## Goal

A shopper can ask whether a price is good, why a shelf price is not ranked, and always hears of a lower shelf price.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [154 — Recognize a typed pack and price](154-recognize-a-typed-pack-and-price.md)
- [x] [155 — Judge a typed deal with the calculator](155-judge-a-typed-deal-with-the-calculator.md)
- [x] [156 — Name the qualifying shelf price in answers](156-name-the-qualifying-shelf-price-in-answers.md)
- [x] [157 — Explain why a shelf price is unranked](157-explain-why-a-shelf-price-is-unranked.md)

## Notes

- Typed price and pack go to `calculate` and are compared with the best buy (`judged.html`).
- Name `cheaperShelf` whenever the best buy is presented (L2-061.3, L2-035.5).
- "Why isn't No Frills first?" gets an explanation (`shelf-price.html`).
- Build on [004](004-stop-ask-sorso-substituting-another-water-brand.md). Keep the same answer behaviour through [038](038-restyle-ask-sorso.md).
