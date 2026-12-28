# 042 — Verify the rest of Ask sorso

**Status:** Completed · **Type:** Epic · **Journey:** J17 · **Effort:** 0.65 days

## Goal

Download, stop, failure, privacy and follow-up behaviour of the chat are proven by tests.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [158 — Verify the private chat entry state](158-verify-the-private-chat-entry-state.md)
- [x] [159 — Check the basic search fallback](159-check-the-basic-search-fallback.md)
- [x] [160 — Verify model download requires a request](160-verify-model-download-requires-a-request.md)
- [x] [161 — Stop the model download cleanly](161-stop-the-model-download-cleanly.md)
- [x] [162 — Verify case totals and sparkling road limits](162-verify-case-totals-and-sparkling-road-limits.md)
- [x] [163 — Carry constraints through follow-up questions](163-carry-constraints-through-follow-up-questions.md)
- [x] [164 — Withdraw a recommendation when its price expires](164-withdraw-a-recommendation-when-its-price-expires.md)
- [x] [165 — Check composer and new chat keyboard actions](165-check-composer-and-new-chat-keyboard-actions.md)
- [x] [166 — Prevent a stopped question from answering late](166-prevent-a-stopped-question-from-answering-late.md)
- [x] [167 — Retain the question on a recoverable failure](167-retain-the-question-on-a-recoverable-failure.md)
- [x] [168 — Treat model output and chat input as plain data](168-treat-model-output-and-chat-input-as-plain.md)
- [x] [169 — Keep questions off the network and out of storage](169-keep-questions-off-the-network-and-out-of.md)

## Notes

- L2-061.1-2, .4-6 and .10-13 with a stub for the browser model. Fix what the tests find; split anything large into a new issue.
- Test the existing chat and retain coverage through [039](039-answer-questions-about-stores-and-end-dates.md), [040](040-understand-budgets-and-exclusions.md) and [041](041-judge-a-typed-deal-and-name-the.md).
