# 038 — Restyle Ask sorso

**Status:** Open · **Type:** Epic · **Journey:** J17 · **Effort:** 0.5 days

## Goal

The conversation, composer and model states take the new look, and each offer card has "Proof".

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [359 — Style the start of Ask sorso](359-style-the-start-of-ask-sorso.md)
- [ ] [360 — Place the question box and send control](360-place-the-question-box-and-send-control.md)
- [ ] [361 — Style the search and model options](361-style-the-search-and-model-options.md)
- [ ] [362 — Show model download progress and recovery](362-show-model-download-progress-and-recovery.md)
- [ ] [363 — Style a pending or failed question](363-style-a-pending-or-failed-question.md)
- [ ] [364 — Put proof on chat price cards](364-put-proof-on-chat-price-cards.md)
- [ ] [365 — Lay out quantities and follow-up answers](365-lay-out-quantities-and-follow-up-answers.md)
- [ ] [366 — Style store answers and missing results](366-style-store-answers-and-missing-results.md)
- [ ] [367 — Keep the chat draft within reach](367-keep-the-chat-draft-within-reach.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/chat/`. Keep the box reachable from 360px (L2-061.14). The mock "Proof" button is missing from offer cards.
- Depends on 008, 024.
