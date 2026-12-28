# 208 — Verify unavailable store facts without a guess

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Read the Costco audit note and absence of any substitute price. Check that unknown hours give a call prompt.

## Requirements

- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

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

- Part of [051](051-acceptance-tests-for-radar-dossier-and-directions.md). Check L2-021.3, L2-021.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Costco retains its exact audit note with no purchasable row, placeholder amount or saved-deal control. Null hours yield a call prompt with the published phone number and check date. Removing the call instruction failed the check.
