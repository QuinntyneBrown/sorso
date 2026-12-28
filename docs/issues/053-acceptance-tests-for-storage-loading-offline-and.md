# 053 — Acceptance tests for storage, loading, offline and unit

**Status:** Completed · **Type:** Epic · **Journey:** J19 · **Effort:** 0.675 days

## Goal

Blocked or corrupted storage, slow or failed loads, offline use and the unit control are proven.

## Requirements

- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher
- [L2-040](../specs/L2.md#l2-040-storage-unavailable-or-full) — Storage unavailable or full
- [L2-041](../specs/L2.md#l2-041-corrupted-or-outdated-stored-state) — Corrupted or outdated stored state
- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [214 — Check keyboard unit selection and announcements](214-check-keyboard-unit-selection-and-announcements.md)
- [x] [215 — Carry the same unit through every shopping view](215-carry-the-same-unit-through-every-shopping-view.md)
- [x] [216 — Check tabular numerals on shopping facts](216-check-tabular-numerals-on-shopping-facts.md)
- [x] [217 — Block device storage on first load](217-block-device-storage-on-first-load.md)
- [x] [218 — Recover a ticket after a quota failure](218-recover-a-ticket-after-a-quota-failure.md)
- [x] [219 — Isolate a corrupted preference and repair it once](219-isolate-a-corrupted-preference-and-repair-it-once.md)
- [x] [220 — Keep valid stored IDs and apply both limits](220-keep-valid-stored-ids-and-apply-both-limits.md)
- [x] [221 — Check the busy state while the catalog is delayed](221-check-the-busy-state-while-the-catalog-is.md)
- [x] [222 — Calculate during a held load](222-calculate-during-a-held-load.md)
- [x] [223 — Exercise failed requests and inline retry](223-exercise-failed-requests-and-inline-retry.md)
- [x] [224 — Recover after reconnecting without a reload](224-recover-after-reconnecting-without-a-reload.md)
- [x] [225 — Contain and retry a failed section](225-contain-and-retry-a-failed-section.md)
- [x] [226 — Calculate after a failed load](226-calculate-after-a-failed-load.md)

## Notes

- Use routed catalog responses and a blocked `localStorage`. Only criteria not already traced.
- These behaviours are independent of visual changes. Rerun after [045](045-remove-the-old-stylesheets.md).
