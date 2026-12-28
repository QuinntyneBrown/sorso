# 054 — Acceptance tests for direct paths, security and privacy

**Status:** Completed · **Type:** Epic · **Journey:** J22 · **Effort:** 0.575 days

## Goal

Every direct path renders from a plain server, and hostile text, routes and links are harmless.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build
- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths
- [L2-054](../specs/L2.md#l2-054-no-accounts-secrets-or-privileged-surface) — No accounts, secrets or privileged surface
- [L2-055](../specs/L2.md#l2-055-privacy-and-third-parties) — Privacy and third parties
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security

## Design

- [Static build, performance, security](../detailed-designs/delivery/static-build/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [170 — Verify the static build has no server bundle](170-verify-the-static-build-has-no-server-bundle.md)
- [x] [171 — Check the built catalog, images and fonts](171-check-the-built-catalog-images-and-fonts.md)
- [x] [172 — Check every direct path on a plain host](172-check-every-direct-path-on-a-plain-host.md)
- [x] [173 — Check the fallback page on an unknown path](173-check-the-fallback-page-on-an-unknown-path.md)
- [x] [174 — Keep the anonymous build free of CNAME](174-keep-the-anonymous-build-free-of-cname.md)
- [x] [175 — Check secrets scanning covers the built files](175-check-secrets-scanning-covers-the-built-files.md)
- [x] [176 — Check outbound links on each kind of page](176-check-outbound-links-on-each-kind-of-page.md)
- [x] [177 — Render catalog markup as plain text](177-render-catalog-markup-as-plain-text.md)
- [x] [178 — Handle invalid route and saved IDs](178-handle-invalid-route-and-saved-ids.md)
- [x] [179 — Refuse non-HTTPS catalog links](179-refuse-non-https-catalog-links.md)

## Notes

- L2-036.1 and .4, L2-037, L2-054.2, L2-055.2, L2-056.1-2 and .4.
- Depends on 002.
