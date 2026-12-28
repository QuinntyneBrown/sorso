# 009 — Restyle notices and toasts and finish their behaviour

**Status:** Open · **Type:** Slice · **Journey:** J19 · **Effort:** 2 days

## Goal

Notices and toasts look and read as designed, leave when they should and appear on every page.

## Requirements

- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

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

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- `LASTS_MS` is 8000; L2-064.2 says 5 seconds.
- The unsaved notice never clears after a successful write (L2-064.6).
- The invalid-record notice shows on the home page only (`home/home.html`); direct visits to other pages say nothing (L2-045.1).
- Mock wording: "Added to your comparison.", "See list", "Prices shown are the last ones loaded."
- Depends on 008.
