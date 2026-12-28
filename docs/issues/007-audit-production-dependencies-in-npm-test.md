# 007 — Audit production dependencies in npm test

**Status:** Completed · **Type:** Epic · **Journey:** J22 · **Effort:** 0.175 days

## Goal

`npm test` fails on a known high or critical vulnerability in a production dependency.

## Requirements

- [L2-054](../specs/L2.md#l2-054-no-accounts-secrets-or-privileged-surface) — No accounts, secrets or privileged surface

## Design

- [Static build, performance, security](../detailed-designs/delivery/static-build/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [490 — Check the production dependency lock](490-check-the-production-dependency-lock.md)
- [x] [491 — Run the production dependency audit](491-run-the-production-dependency-audit.md)
- [x] [492 — Exclude privileged routes and server forms](492-exclude-privileged-routes-and-server-forms.md)

## Notes

- L2-054.3. Also assert there is no sign-in, upload or server form (L2-054.1).
