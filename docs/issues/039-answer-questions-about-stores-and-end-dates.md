# 039 — Answer questions about stores and end dates

**Status:** Completed · **Type:** Epic · **Journey:** J17 · **Effort:** 0.3 days

## Goal

Ask sorso gives hours, address, phone, distance and end dates from the catalog and never says a store is open.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [143 — Recognize store questions in both chat paths](143-recognize-store-questions-in-both-chat-paths.md)
- [x] [144 — Answer store hours without an open-now claim](144-answer-store-hours-without-an-open-now-claim.md)
- [x] [145 — Answer address and phone questions](145-answer-address-and-phone-questions.md)
- [x] [146 — Answer road-distance questions](146-answer-road-distance-questions.md)
- [x] [147 — Answer when a flyer ends](147-answer-when-a-flyer-ends.md)

## Notes

- L2-061.8. Add the intent `store`. Mock: `pages/chat/store-hours.html`.
- Build on [004](004-stop-ask-sorso-substituting-another-water-brand.md). Keep the same answer behaviour through [038](038-restyle-ask-sorso.md).
