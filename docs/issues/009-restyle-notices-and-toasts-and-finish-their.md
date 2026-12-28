# 009 — Restyle notices and toasts and finish their behaviour

**Status:** Open · **Type:** Epic · **Journey:** J19 · **Effort:** 0.55 days

## Goal

Notices and toasts look and read as designed, leave when they should and appear on every page.

## Requirements

- [L2-064](../specs/L2.md#l2-064-notices-and-confirmations) — Notices and confirmations
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [315 — Link an added offer to the right page](315-link-an-added-offer-to-the-right-page.md)
- [ ] [316 — Clear routine confirmations after five seconds](316-clear-routine-confirmations-after-five-seconds.md)
- [ ] [317 — Preserve a focused toast and Undo](317-preserve-a-focused-toast-and-undo.md)
- [ ] [318 — Keep refusal messages until resolved](318-keep-refusal-messages-until-resolved.md)
- [ ] [319 — Keep the toast clear of focused controls](319-keep-the-toast-clear-of-focused-controls.md)
- [ ] [320 — Apply the lasting notice pattern](320-apply-the-lasting-notice-pattern.md)
- [ ] [321 — Show invalid record notices on direct routes](321-show-invalid-record-notices-on-direct-routes.md)
- [ ] [322 — Stack the notices on a phone](322-stack-the-notices-on-a-phone.md)
- [ ] [323 — Clear unsaved status on a successful write](323-clear-unsaved-status-on-a-successful-write.md)
- [ ] [324 — Clear each resolved notice independently](324-clear-each-resolved-notice-independently.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- `LASTS_MS` is 8000; L2-064.2 says 5 seconds.
- The unsaved notice never clears after a successful write (L2-064.6).
- The invalid-record notice shows on the home page only (`home/home.html`); direct visits to other pages say nothing (L2-045.1).
- Mock wording: "Added to your comparison.", "See list", "Prices shown are the last ones loaded."
- Keep notice behaviour independent of [008](008-move-the-app-shell-to-the-design.md). Check the styled notices against the new header and tab bar.
