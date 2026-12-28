# Static build, performance, security and privacy

## Overview

sorso runs as plain files with no server code. This feature produces those files, gives each known address its own page, and enforces limits on size, secrets and outside requests.

**static host** — server that returns files and applies no rewrite rule

**direct path** — address that returns its page without passing through the home page

**budget** — largest compressed size allowed for one part of the first load

**Content Security Policy** — rule in the page that limits where scripts, styles, fonts, images and connections may come from

There are no accounts, cookies or analytics. The calculator and chat forms process their inputs entirely in the browser.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| Angular build | `frontend/angular.json` | Hashed scripts and styles in `dist/` |
| Post-build step | `tools/build/postbuild.ts` | Preloads, build revision, `404.html` and direct paths |
| Local host | `tools/build/serve.ts` | Serves `dist/` as a plain static host does |
| Budget check | `tools/build/budgets.ts` | Sums the first load and compares it with each limit |
| Secret check | `tools/build/secrets.ts` | Scans tracked files and `dist/` |
| Page shell | `frontend/src/index.html` | Content Security Policy and theme script |
| `TimeStore` | `time/time-store.ts` | Keeps the minute update to the countdown |

### Rules

- The browser suites run against one plain static origin with no reused server. Each imports the guarded test that reports outside requests and non-GET requests. Verify both the Playwright settings and the import in every spec.
- Only the public purchase research paths and the fallback are registered. Check the rendered pages for account controls, uploads and server forms. A submit event on a local form must be cancelled.
- Run `npm audit --omit=dev --audit-level=high` in `npm test`. A high or critical production finding or a failed registry check stops the command. The browser app makes no registry requests.
- Compare each workspace’s runtime declarations with the root lockfile. Require exact versions and integrity for every external production entry, including transitive dependencies. Check the installed versions in a clean `npm ci` checkout.
- Reject non-HTTPS store and offer sources at build time. For an already loaded damaged file, keep the usable facts and check date. Drop invalid anchors, including links on chat offer cards.
- Invalid store and offer IDs show a recoverable not-found view and never change saved choices. Reject malformed IDs before applying storage limits. Discard unknown comparison IDs after loading. A formerly valid saved offer retains a removable “No longer listed” place on the ticket.
- Exercise untrusted text using harmless tagged fixture labels. The hero, board and deal card must preserve every character. The browser must create no elements from the label.
- For each page type, compare outbound URLs with the exact published sources, guide references and mapping URLs built only from the fixed origin and verified store addresses. Web links open in a new tab with `noopener noreferrer`. Telephone actions use only the store number.
- Check the secret scanner against a throwaway Git repository with a tracked file, an untracked file and ignored `dist/` content. Report paths and finding categories only. Keep the real scan in `npm test`.
- Until the owner chooses a domain, fail the static check on a `CNAME` file at any depth, including the root of the site.
- A missing page responds with HTTP 404 and the built `404.html`. Keep that address while the router renders “Page not found”. The recovery link must reach the live prices view.
- Compare every published direct page with the built shell, using the live catalog. The fixture server uses the same page writer in a temporary directory. Each browser test opens a fresh URL and checks the HTTP status and the matching heading, store address or offer and source.
- Resolve the shell references, manifest icons, CSS URLs, bundled image and font paths and the two computed pack illustrations under `dist/`. A missing or empty asset fails the static check with its path. Require a hashed catalog preload and local fonts.
- After the build, `npm run test:static` checks the local browser entry and rejects server directories, Node entry files and server manifests anywhere under `dist/`. Check `npm ci` and `npm run build` in a fresh clone as well.
- A fresh visit loads the current page first. The offline cache waits for the first keyboard, pointer or wheel action, then uses an idle callback after load. The browser checks the compressed script transfers before that first action.
- `npm run build` runs the catalog build, the Angular build and the post-build step, in that order.
- `postbuild.ts` copies `index.html` to `guide`, `lista`, `compare`, `chat`, each `store/<id>` and each `deal/<id>`. It writes no `CNAME` file.
- The policy sets `default-src` to `'none'` and allows same-origin scripts, connections and fonts. Images may also be `data:` addresses, and styles may be inline.
- `guard.spec.ts` checks the directives in the served page against the allowed sources (`L2-056.3`). The [journey guard](../verification/README.md) checks requests, cookies and policy violations during each browser test.
- The best buy is painted first. `Home` loads the comparison and leaderboard immediately. Both count toward the initial JavaScript budget, along with their static imports. The calculator and radar load on request or near the viewport. The dossier loads on its route.
- Catalog text, route parameters, stored ids and typed values are untrusted. They are shown as text or compared with known ids.

| Budget | Limit |
|---|---|
| JavaScript | 150 KB |
| CSS | 30 KB |
| Catalog | 40 KB |
| Fonts | 100 KB |
| Total at 360px | 500 KB |
| Total at 1280px | 650 KB |

### Failure handling

A missing chunk, an exceeded budget or a found secret ends the command with exit code 1 and names the cause. At run time a failed chunk affects its own section or page only.

### Security

| Threat | Control |
|---|---|
| Script in catalog text | Angular interpolation and the policy |
| Hostile address | `safeUrl` keeps `https` links only |
| Hostile route or stored id | Compared with catalog ids or a fixed pattern |
| Leak to another site | No third-party request; links carry `rel="noopener noreferrer"` |
| Secret in the repository | `npm run test:secrets` |

### Dependencies

[Catalog validation](../../catalog/catalog-validation/README.md) runs first and supplies the hashed catalog. [Verification](../verification/README.md) runs the budget and secret checks in `npm test`.

### Not built

- **Load and interaction times (`L2-052`, `L2-053`).** No command measures paint, layout shift, blocking time or interaction delay. The tool for this measurement is `<TO SUPPLY>`.
- **200-offer catalog (`L2-053`).** No large test catalog exists. `serve.ts` accepts `--catalog`, so a generated catalog can replace the published one in a test.
- **Hosting.** The host and the domain are `<TO SUPPLY>`. No requirement names either.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-036` | `L1-011` | Static production build. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-037` | `L1-011` | Direct paths. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-052` | `L1-016` | Measured on the production build with compression, on a mid-range mobile profile (1.6 Mbps down, 150 ms round trip, 4× CPU slowdown, empty cache), as the median of 5 runs. |
| `L2-053` | `L1-016` | Interaction performance. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-054` | `L1-017` | The site is public and read-only, so there is nothing to authenticate or authorize (A-09). |
| `L2-055` | `L1-017` | Privacy and third parties. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-056` | `L1-017` | Untrusted input and content security. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

The maintainer runs the build. The shopper receives files only, and outside sites open only through a link that the shopper follows.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The build tools produce everything that the static host serves. No container runs server code for sorso.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

Four small Node programs surround the Angular build, and each works on `dist/`.

![C4 component view for the static build](diagrams/c4-component.png)

### Class structure

The diagram shows the files of the output and the commands that create or check them. The build has no classes.

![Class diagram for the static build](diagrams/class-structure.png)

### Behaviour — build the site

Each step stops the chain when it fails, so an invalid catalog never reaches the output.

![Sequence diagram: build the site](diagrams/sequence-build.png)

### Behaviour — load the home page

The best buy needs only the first script and the catalog; everything below it follows.

![Sequence diagram: load the home page](diagrams/sequence-first-load.png)
