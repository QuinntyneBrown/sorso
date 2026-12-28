# 059 — Choose a host and publish the site

**Status:** Open · **Type:** Epic · **Journey:** J22 · **Effort:** 0.275 days

## Goal

A shopper can open sorso at a public address, deployed from `main` only after the checks pass.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build
- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning

## Design

- [Static build, performance, security](../detailed-designs/delivery/static-build/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [460 — Record the static host selection](460-record-the-static-host-selection.md)
- [ ] [461 — Prepare the tested static output for release](461-prepare-the-tested-static-output-for-release.md)
- [ ] [462 — Publish the checked main build](462-publish-the-checked-main-build.md)
- [ ] [463 — Verify direct paths at the published address](463-verify-direct-paths-at-the-published-address.md)
- [ ] [464 — Check published compression and freshness](464-check-published-compression-and-freshness.md)

## Notes

- **Needs an owner decision and account:** the host. Nothing is chosen; the repository has no deploy or CI workflow.
- The host must serve direct paths without rewrite rules, compress, and not cache the old catalog (L2-037, L2-038.1).
- Publication depends on 058. Provider selection and release instructions can proceed before it.
