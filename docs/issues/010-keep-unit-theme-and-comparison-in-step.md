# 010 — Keep unit, theme and comparison in step across tabs

**Status:** Open · **Type:** Epic · **Journey:** J19 · **Effort:** 0.3 days

## Goal

A choice made in one tab shows in the others without a reload.

## Requirements

- [L2-039](../specs/L2.md#l2-039-what-is-stored-on-the-device) — What is stored on the device

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [067 — Sync the selected unit between tabs](067-sync-the-selected-unit-between-tabs.md)
- [x] [068 — Sync the theme between tabs](068-sync-the-theme-between-tabs.md)
- [x] [069 — Sync comparison selections between tabs](069-sync-comparison-selections-between-tabs.md)
- [x] [070 — Verify that ticket changes reach another tab](070-verify-that-ticket-changes-reach-another-tab.md)
- [ ] [071 — Limit saved choices to the four device keys](071-limit-saved-choices-to-the-four-device-keys.md)

## Notes

- Only `ShortlistStore` calls `DeviceStorage.watch`; add it to `UnitStore`, `ThemeStore` and `CompareStore` (L2-039.2). Test that only the four keys are stored (L2-039.1).
