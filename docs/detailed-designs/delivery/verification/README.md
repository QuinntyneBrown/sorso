# State verification and traceability

## Overview

A price site earns trust only when each stated behaviour is proven. This feature defines how the tests are arranged, how a test names its requirement, and which states a release shall pass.

**page object** — class that holds every locator and action for the pages

**state group** — set of screen states, A to G, that `L2-057` lists

**trace** — comment `// Traces to: L2-xxx` above an acceptance test

**fixture catalog** — fixed copy of the catalog checked on 2026-12-27

Tests run against the production build, a controlled clock and the fixture catalog. The result therefore depends on neither the day of the run nor the last price refresh.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `npm test` | `package.json` | Catalog, production audit, tool and unit tests, build, static checks, browser journeys, budgets and secret scan |
| Unit tests | `frontend/src/app/domain/domain.spec.ts` | Domain functions and `shoppingQuery` |
| Browser tests | `frontend/e2e/journeys.spec.ts` | Journeys, accessibility scans and width checks |
| Test tool tests | `frontend/e2e/guard.spec.ts`, `fixture.spec.ts` | Each breach the guard reports, and the served fixture catalog |
| `Guard` | `frontend/e2e/guard.ts` | The `test` every browser spec imports; fails a test on an undeclared breach |
| Fixture catalog | `frontend/e2e/fixtures/catalog.source.json` | Source of the fixed copy |
| `Site` | `frontend/e2e/pages/site.page.ts` | The page object |
| Playwright settings | `frontend/playwright.config.ts` | Builds the fixture catalog, serves `dist/` through `serve.ts --catalog` and sets the Toronto time zone |

### Rules

- Run `npm run traces` to list missing, partial and pending criteria in L2 order. Count a partial test separately until the whole behaviour has a trace. Keep pending measurements visible even with a partial browser check.
- Record manual checks in [the register](../../../specs/manual-checks.json) with a criterion id, reason and pending or passed status. A passed check must include evidence. Pending checks remain visible and give no passing result.
- Use the syntax tree to find a trace immediately above a test, a test suite or a loop that runs cases. Preserve the file and test line, distinguish partial evidence, and reject unknown criteria. Comments on helpers or skipped tests give no credit.
- Read the numbered lines below each L2 acceptance heading. Check numbering within each requirement, reject duplicate ids and compare the totals with the detailed design index.
- Check Angular decorators, including aliases. Reject NgModule, standalone opt-outs, decorator inputs and outputs, and reassignable template fields. Private timers and cancellation handles remain ordinary implementation details.
- The static tests parse component decorators with the TypeScript compiler. Each component has its own folder and references HTML and SCSS files there. Inline templates, inline styles and missing files fail the check.
- Run one Playwright worker for every two available CPUs, with at least one worker and at most eight. Every worker uses an isolated browser context and the same read-only fixture. The push check still runs the entire suite.
- `Site.open` installs the test clock before the page loads, at `2026-12-27T12:00:00-05:00` unless a test gives another time.
- The fixture catalog is built into `test-results/fixture-catalog/` before the server starts. `serve.ts` answers every `data/catalog.<hash>.json` with it, and serves actual `store/<id>` and `deal/<id>` pages written in a temporary directory with the production page writer. The static checks separately cover the live addresses in `dist/`.
- A change to the catalog schema also changes the fixture, or the browser tests do not start.
- The guard reports console errors and warnings, uncaught errors, requests that are not `GET` or leave the site's origin, cookies, permission requests and policy violations. A test declares an expected report with `guard.allow`. The `/nowhere` scan declares its 404.
- A trace names criteria, as in `// Traces to: L2-008.4`. `(part)` marks a criterion the test proves only in part, so it still needs a test.
- `Site.settle` waits for deferred parts and finishes animations. Fixed sleeps are not used.
- `Site.violations` runs axe with the WCAG A and AA rule sets. `Site.overflow` measures horizontal scroll.
- Components are standalone, one folder each, with separate `.ts`, `.html` and `.scss` files. The application has no `NgModule`.
- Domain functions import nothing from Angular, so the unit tests and the catalog tools call them directly.

### State coverage

| Group | Covered now |
|---|---|
| A | Best buy current and none current |
| B | One unit change, filtered, no match |
| C | Dossier without a price |
| D | Calculator valid and invalid; comparison with two offers; page scans of the deal card and blank list |
| E | Guide page scan |
| F | Stale notice, page not found |
| G | One basic answer |

### Failure handling

A failed test keeps a Playwright trace under `test-results/`. A failure in any step of `npm test` stops the steps after it.

### Dependencies

[Static build](../static-build/README.md) supplies the output under test. All other designs name their own missing tests.

### Not built

- **Trace check (`L2-058`).** Many criteria have no test. The design adds a script `check-traces.ts` that fails when a criterion has neither a full trace nor a recorded manual reason.
- **State matrix (`L2-057`).** The design adds the missing states of groups A to G at 360px and 1280px in both themes, with a layout check at 768px.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-057` | `L1-018` | Each group is verified on the production build at 360px and 1280px, in light and dark, with a layout check at 768px. ([L2.md](../../../specs/L2.md) holds the table that goes with this text.) |
| `L2-058` | `L1-018` | Code structure and traceability. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

Verification protects the shopper from a wrong or lapsed price and gives the maintainer one command to run.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The browser tests exercise the output of the build tools through a local static host.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

The specs hold assertions, `Site` holds the locators and `Guard` watches each test. All run against the served build.

![C4 component view for verification and traceability](diagrams/c4-component.png)

### Class structure

`Site` and `Guard` are the classes of the tests. The trace check is part of the design and is not built.

![Class diagram for verification and traceability](diagrams/class-structure.png)

### Behaviour — verify one state

The guard starts watching and the clock is fixed before the page opens. Each state is asserted, scanned and measured.

![Sequence diagram: verify one state](diagrams/sequence-journey.png)

### Behaviour — run every check

One command runs the whole chain in order and stops at the first failure.

![Sequence diagram: run every check](diagrams/sequence-npm-test.png)
