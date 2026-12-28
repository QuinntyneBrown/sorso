# 040 — Understand budgets and exclusions

**Status:** Completed · **Type:** Epic · **Journey:** J17 · **Effort:** 0.375 days

## Goal

A budget or bottle count is answered in whole packs, and "not cans" excludes cans and says so.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [148 — Recognize a budget in cents](148-recognize-a-budget-in-cents.md)
- [x] [149 — Fit whole packs inside the budget](149-fit-whole-packs-inside-the-budget.md)
- [x] [150 — State what the budget buys](150-state-what-the-budget-buys.md)
- [x] [151 — Round a bottle request up to whole packs](151-round-a-bottle-request-up-to-whole-packs.md)
- [x] [152 — Parse exclusions independently of positive filters](152-parse-exclusions-independently-of-positive-filters.md)
- [x] [153 — State and apply the exclusions in chat](153-state-and-apply-the-exclusions-in-chat.md)

## Notes

- L2-061.7. Add `budgetCents` and `exclude` to the query; today "not cans" reads as a request for cans. Mock: `excluded.html`.
- Build on [004](004-stop-ask-sorso-substituting-another-water-brand.md). Keep the same answer behaviour through [038](038-restyle-ask-sorso.md).
