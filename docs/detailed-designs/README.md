# sorso detailed designs

This tree holds the software design of **sorso** (edition `sorso-v1`), written against the [L2 requirements](../specs/L2.md) and the [L1 requirements](../specs/L1.md). [AGENTS.md](../../AGENTS.md) wins where a design and an engineering rule differ.

Each design describes the code that exists. A part that the requirements ask for and the code lacks is under the heading "Not built" in its design, and has the stereotype «Not built» in diagrams. A fact that nobody has decided reads `<TO SUPPLY>`.

## Coverage

The 16 designs cover all 64 L2 requirements, each exactly once, with their 315 acceptance criteria.

| Feature design | Subsystem | L2 requirements |
|---|---|---|
| [Catalog schema, validation and delivery](catalog/catalog-validation/README.md) | catalog | `L2-031`, `L2-034`, `L2-035`, `L2-038`, `L2-045` |
| [Flyer windows, staleness and Toronto time](catalog/offer-status/README.md) | catalog | `L2-032`, `L2-033` |
| [Best Buy of the Week](discovery/best-buy/README.md) | discovery | `L2-001`, `L2-002`, `L2-003`, `L2-004`, `L2-062` |
| [Water price leaderboard, filters and sorting](discovery/leaderboard-filters/README.md) | discovery | `L2-005`, `L2-006`, `L2-007`, `L2-016`, `L2-017`, `L2-018` |
| [Tools for browser assistants (WebMCP)](discovery/webmcp/README.md) | discovery | `L2-060` |
| [Ask sorso](discovery/ask-sorso/README.md) | discovery | `L2-061` |
| [Unit prices and Truth Calculator](pricing/units-calculator/README.md) | pricing | `L2-008`, `L2-009`, `L2-010`, `L2-011` |
| [Il Sorso score](pricing/il-sorso/README.md) | pricing | `L2-012`, `L2-013`, `L2-014`, `L2-015` |
| [Store radar and store dossier](stores/radar-dossier/README.md) | stores | `L2-019`, `L2-020`, `L2-021`, `L2-022`, `L2-023` |
| [Side-by-side comparison](decisions/comparison/README.md) | decisions | `L2-024`, `L2-025` |
| [La Mia Lista and deal card](decisions/lista-deal-card/README.md) | decisions | `L2-026`, `L2-027` |
| [Buyer's guide, provenance and stale warnings](trust/guide-provenance/README.md) | trust | `L2-028`, `L2-029`, `L2-030` |
| [App shell, theming, accessibility and responsive layout](platform/app-shell/README.md) | platform | `L2-042`, `L2-047`, `L2-048`, `L2-049`, `L2-050`, `L2-051`, `L2-059`, `L2-063` |
| [Device state, notices and recovery](platform/resilience-notices/README.md) | platform | `L2-039`, `L2-040`, `L2-041`, `L2-043`, `L2-044`, `L2-046`, `L2-064` |
| [Static build, performance, security and privacy](delivery/static-build/README.md) | delivery | `L2-036`, `L2-037`, `L2-052`, `L2-053`, `L2-054`, `L2-055`, `L2-056` |
| [State verification and traceability](delivery/verification/README.md) | delivery | `L2-057`, `L2-058` |

## Architecture

sorso is a static Angular application without a backend. At run time it requests files of its own site only. Listings and map services open when the shopper follows a link.

![C4 system context for sorso](diagrams/c4-context.png)

The build tools turn the hand-checked source catalog into a hashed file and a set of static pages. Device storage holds four choices of the shopper.

![C4 container view for sorso](diagrams/c4-container.png)

### Layers

| Layer | Location | Rule |
|---|---|---|
| Domain | `frontend/src/app/domain/` | Pure TypeScript without Angular; the catalog tools import it |
| Services | `catalog/`, `core/`, `time/`, `units/`, `theme/`, `compare/`, `shortlist/`, `toasts/`, `connectivity/`, `share/`, `price-source/` in `frontend/src/app/` | Signal stores and the only access to browser interfaces |
| Components | One folder each in `frontend/src/app/` | Standalone, with separate `.ts`, `.html` and `.scss` files |
| Styles | `frontend/src/styles/` | Tokens and BEM class names of the earlier look; the [design system](../design-system/README.md) replaces them (`L2-050`) |
| Tools | `tools/catalog/`, `tools/build/` | Catalog build and checks; direct paths, budgets and secret scan |
| Data | `data/` | Source catalog and JSON Schema |

### Routes

| Path | View | Loaded |
|---|---|---|
| `/` | `Home`: best buy, leaderboard, radar, calculator | At start; parts deferred |
| `/store/:id` | `Home` with `Dossier` open | On demand |
| `/compare` | `ComparePage` | On demand |
| `/lista` | `ListaPage` | On demand |
| `/deal/:id` | `DealPage` | On demand |
| `/guide` | `GuidePage` | On demand |
| `/chat` | `ChatPage` | On demand |
| Any other | `NotFound` | At start |

### State ownership

| State | Owner | Kept in |
|---|---|---|
| Catalog and its load state | `CatalogRepository` | Memory |
| Clock | `TimeStore` | Memory |
| Unit | `UnitStore` | `sorso.v1.unit` |
| Theme | `ThemeStore` | `sorso.v1.theme` |
| Comparison | `CompareStore` | `sorso.v1.compare` |
| La Mia Lista | `ShortlistStore` | `sorso.v1.lista` |
| Filters and sort | `Leaderboard` | Memory |
| Calculator entries | `TruthCalculator` | Memory |
| Conversation | `ChatPage` | Memory |
| Open store | Address `/store/:id` | Address |
| Open proof | `PriceSourceStore` | Memory |
| Messages | `ToastStore` | Memory |

Status, ranks, scores and unit prices are derived on demand and stored nowhere.

## Dependencies

An arrow points from a design to one that it uses. Offer status and units depend on no other design, so they come first in any build order.

![Dependency graph of the feature designs](diagrams/dependencies.png)

## Security

sorso has no accounts, secrets, server or visitor data. Catalog text, route parameters, typed values, stored values, assistant arguments and model output are untrusted. They are checked against closed value lists, fixed patterns or catalog ids, and shown as text.

A Content Security Policy allows same-origin scripts, connections and fonts only. The [static build](delivery/static-build/README.md) design lists the threats and controls.

## Test strategy

| Level | Tool | Scope now |
|---|---|---|
| Catalog | `npm run catalog:validate` | Schema, records, dates and scores |
| Unit | Vitest, `domain.spec.ts` | Domain functions and the chat query |
| Browser | Playwright and axe, `journeys.spec.ts` | Journeys and page scans on the production build |
| Size | `npm run test:budgets` | Compressed first load |
| Secrets | `npm run test:secrets` | Repository and output |

`npm test` runs all five with the build. New behaviour starts with a failing acceptance test that names its requirement with `// Traces to: L2-xxx`. Locators belong to the page objects in `frontend/e2e/pages/`. The [verification](delivery/verification/README.md) design covers the state matrix.

## Gaps

[L1](../specs/L1.md) lists the known gaps of the data and the app, and the open decisions. The table gives the part of each design that is not built.

| Gap | L2 | Design |
|---|---|---|
| One dollar buys comparison | `L2-062` | [Best Buy of the Week](discovery/best-buy/README.md) |
| Call link and dossier control beside the lower shelf price; score control; equal shelf price | `L2-001`, `L2-002` | [Best Buy of the Week](discovery/best-buy/README.md) |
| Filter sentence, short lists, separate score lists, distance choices 8 and 15, drive estimate in a row | `L2-006`, `L2-016`, `L2-017`, `L2-018` | [Water price leaderboard, filters and sorting](discovery/leaderboard-filters/README.md) |
| Pairs of filters in the no-match state | `L2-044` | [Water price leaderboard, filters and sorting](discovery/leaderboard-filters/README.md) |
| Chat answers about stores, budgets, exclusions, end dates, typed deals, unknown names and the shelf price | `L2-061` | [Ask sorso](discovery/ask-sorso/README.md) |
| Calculator as a sentence | `L2-010` | [Unit prices and Truth Calculator](pricing/units-calculator/README.md) |
| Short store list below 768px | `L2-019` | [Store radar and store dossier](stores/radar-dossier/README.md) |
| Undo, separate verdicts, five suggestions and refusal text | `L2-024`, `L2-025` | [Side-by-side comparison](decisions/comparison/README.md) |
| One stub for each kind; lower shelf price in shared text | `L2-026`, `L2-027`, `L2-035` | [La Mia Lista and deal card](decisions/lista-deal-card/README.md) |
| Folding topics and two topics outside the list | `L2-028` | [Buyer's guide, provenance and stale warnings](trust/guide-provenance/README.md) |
| Look of the design system; two headings during loading and failure; forced colours; short windows | `L2-047`, `L2-048`, `L2-050` | [App shell, theming, accessibility and responsive layout](platform/app-shell/README.md) |
| Unit, theme and comparison across tabs; unsaved notice that ends; toast time | `L2-039`, `L2-064` | [Device state, notices and recovery](platform/resilience-notices/README.md) |
| Load time, interaction time, dependency audit and request checks | `L2-036`, `L2-052`, `L2-053`, `L2-054`, `L2-055` | [Static build, performance, security and privacy](delivery/static-build/README.md) |
| Traces, state matrix, fixture catalog and locators in a spec | `L2-057`, `L2-058` | [State verification and traceability](delivery/verification/README.md) |

### Undecided

| Item | State |
|---|---|
| Host and domain | `<TO SUPPLY>` |
| Tool that measures load and interaction times | `<TO SUPPLY>` |
| Number of stores in the short radar list | `<TO SUPPLY>` |
| Recorded manual review of images and copy | `<TO SUPPLY>` |

## Traceability

| L2 | L1 | Criteria | Feature design |
|---|---|---|---|
| `L2-001` Best buy selection | `L1-001` | 6 | [discovery/best-buy](discovery/best-buy/README.md) |
| `L2-002` Best buy content | `L1-001` | 7 | [discovery/best-buy](discovery/best-buy/README.md) |
| `L2-003` Saving against the usual price | `L1-001` | 3 | [discovery/best-buy](discovery/best-buy/README.md) |
| `L2-004` Flyer countdown | `L1-001` | 4 | [discovery/best-buy](discovery/best-buy/README.md) |
| `L2-005` Leaderboard coverage and stores with no price | `L1-002` | 5 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-006` Leaderboard rows and ranking | `L1-002` | 9 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-007` Store list integrity | `L1-002` | 2 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-008` Unit switcher | `L1-003` | 6 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-009` Exact conversion and rounding | `L1-003` | 4 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-010` Truth Calculator | `L1-003` | 7 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-011` Calculator validation and recovery | `L1-003` | 5 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-012` Il Sorso price component | `L1-004` | 5 | [pricing/il-sorso](pricing/il-sorso/README.md) |
| `L2-013` Il Sorso proximity and freshness components | `L1-004` | 3 | [pricing/il-sorso](pricing/il-sorso/README.md) |
| `L2-014` Il Sorso score | `L1-004` | 4 | [pricing/il-sorso](pricing/il-sorso/README.md) |
| `L2-015` Score explanation and tie-breaks | `L1-004` | 4 | [pricing/il-sorso](pricing/il-sorso/README.md) |
| `L2-016` Filters | `L1-005` | 6 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-017` Sorting | `L1-005` | 5 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-018` Filter usability | `L1-005` | 6 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-019` Store radar | `L1-006` | 7 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-020` Store dossier | `L1-006` | 5 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-021` Dossier content | `L1-006` | 5 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-022` Directions | `L1-006` | 4 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-023` Distance and travel-time labels | `L1-006` | 3 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-024` Comparison selection | `L1-007` | 6 | [decisions/comparison](decisions/comparison/README.md) |
| `L2-025` Comparison content | `L1-007` | 8 | [decisions/comparison](decisions/comparison/README.md) |
| `L2-026` La Mia Lista | `L1-007` | 8 | [decisions/lista-deal-card](decisions/lista-deal-card/README.md) |
| `L2-027` Deal card | `L1-007` | 7 | [decisions/lista-deal-card](decisions/lista-deal-card/README.md) |
| `L2-028` Buyer's guide | `L1-008` | 7 | [trust/guide-provenance](trust/guide-provenance/README.md) |
| `L2-029` Provenance on every offer | `L1-008` | 4 | [trust/guide-provenance](trust/guide-provenance/README.md) |
| `L2-030` Stale and expired warnings | `L1-008` | 4 | [trust/guide-provenance](trust/guide-provenance/README.md) |
| `L2-031` Catalog schema | `L1-009` | 5 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-032` Flyer window status in Toronto time | `L1-010` | 5 | [catalog/offer-status](catalog/offer-status/README.md) |
| `L2-033` Prices without a window, and offers not yet started | `L1-010` | 6 | [catalog/offer-status](catalog/offer-status/README.md) |
| `L2-034` Reproducible build and validation of the catalog | `L1-009` | 5 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-035` No invented facts | `L1-009` | 5 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-036` Static production build | `L1-011` | 4 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-037` Direct paths | `L1-011` | 3 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-038` Catalog delivery and versioning | `L1-011` | 3 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-039` What is stored on the device | `L1-012` | 2 | [platform/resilience-notices](platform/resilience-notices/README.md) |
| `L2-040` Storage unavailable or full | `L1-012` | 3 | [platform/resilience-notices](platform/resilience-notices/README.md) |
| `L2-041` Corrupted or outdated stored state | `L1-012` | 4 | [platform/resilience-notices](platform/resilience-notices/README.md) |
| `L2-042` Theme choice | `L1-012` | 3 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-043` Loading state | `L1-013` | 4 | [platform/resilience-notices](platform/resilience-notices/README.md) |
| `L2-044` No-match and no-current states | `L1-013` | 4 | [platform/resilience-notices](platform/resilience-notices/README.md) |
| `L2-045` Invalid records | `L1-013` | 3 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-046` Load failure, offline and retry | `L1-013` | 6 | [platform/resilience-notices](platform/resilience-notices/README.md) |
| `L2-047` Keyboard and screen reader operation | `L1-014` | 6 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-048` Visual accessibility | `L1-014` | 8 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-049` Motion and language | `L1-014` | 3 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-050` Original brand and design tokens | `L1-015` | 3 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-051` Responsive layout | `L1-015` | 7 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-052` Page load performance | `L1-016` | 5 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-053` Interaction performance | `L1-016` | 3 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-054` No accounts, secrets or privileged surface | `L1-017` | 3 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-055` Privacy and third parties | `L1-017` | 3 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-056` Untrusted input and content security | `L1-017` | 4 | [delivery/static-build](delivery/static-build/README.md) |
| `L2-057` State verification | `L1-018` | 2 | [delivery/verification](delivery/verification/README.md) |
| `L2-058` Code structure and traceability | `L1-018` | 3 | [delivery/verification](delivery/verification/README.md) |
| `L2-059` Build and data diagnostics | `L1-018` | 3 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-060` Tools for browser assistants (WebMCP) | `L1-002` | 6 | [discovery/webmcp](discovery/webmcp/README.md) |
| `L2-061` Ask sorso | `L1-019` | 14 | [discovery/ask-sorso](discovery/ask-sorso/README.md) |
| `L2-062` One dollar buys | `L1-001` | 6 | [discovery/best-buy](discovery/best-buy/README.md) |
| `L2-063` Page shell and navigation | `L1-015` | 6 | [platform/app-shell](platform/app-shell/README.md) |
| `L2-064` Notices and confirmations | `L1-013` | 6 | [platform/resilience-notices](platform/resilience-notices/README.md) |
